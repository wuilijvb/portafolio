using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;

namespace MauiApp3.vistas;

public partial class AgendaVersion2 : ContentPage
{
    static readonly HttpClient httpClient = new HttpClient
    {
        BaseAddress = new Uri("http://10.0.2.2:5000/"),
        Timeout = TimeSpan.FromSeconds(15)
    };

    string? token;
    int idContacto;
    byte[]? fotoNueva;

    public AgendaVersion2()
    {
        InitializeComponent();
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        if (Formulario.IsEnabled)
            await ConsultarConfiguracionAsync();
    }

    private async Task ConsultarConfiguracionAsync()
    {
        Formulario.IsEnabled = false;
        Login.IsVisible = Agenda.IsVisible = Btn_reintentar.IsVisible = false;
        Lbl_estado.Text = "Consultando configuración...";
        Lbl_estado.IsVisible = true;

        try
        {
            Configuracion? config = await httpClient.GetFromJsonAsync<Configuracion>("configuracion");
            if (config?.Permiso != 1)
            {
                MostrarBloqueo();
                return;
            }

            Lbl_estado.IsVisible = false;
            Login.IsVisible = token == null;
            Agenda.IsVisible = token != null;
        }
        catch (Exception)
        {
            Lbl_estado.Text = "No se pudo consultar la configuración de la API.";
            Btn_reintentar.IsVisible = true;
        }
        finally
        {
            Formulario.IsEnabled = true;
        }
    }

    private void MostrarBloqueo()
    {
        token = null;
        Txt_password.Text = "";
        Limpiar();
        Login.IsVisible = Agenda.IsVisible = false;
        Lbl_estado.Text = "Aplicación bloqueada";
        Lbl_estado.IsVisible = Btn_reintentar.IsVisible = true;
    }

    private async void Reintentar_Clicked(object? sender, EventArgs e)
    {
        await ConsultarConfiguracionAsync();
    }

    private async void Entrar_Clicked(object? sender, EventArgs e)
    {
        string usuario = Txt_usuario.Text?.Trim() ?? "";
        string password = Txt_password.Text ?? "";
        if (usuario == "" || string.IsNullOrWhiteSpace(password))
        {
            await DisplayAlertAsync("Error", "Ingrese usuario y contraseña", "OK");
            return;
        }

        await EjecutarAsync(async () =>
        {
            using HttpResponseMessage respuesta = await httpClient.PostAsJsonAsync(
                "login", new { Usuario = usuario, Contrasena = password }, new JsonSerializerOptions());

            if (!await RevisarRespuestaAsync(respuesta))
                return;

            Sesion? sesion = await respuesta.Content.ReadFromJsonAsync<Sesion>();
            token = sesion?.Token ?? throw new InvalidOperationException("La API no devolvió la sesión.");
            Txt_password.Text = "";
            Login.IsVisible = false;
            Agenda.IsVisible = true;
        });
    }

    private async void Foto_Clicked(object? sender, EventArgs e)
    {
        await EjecutarAsync(async () =>
        {
            if (!MediaPicker.Default.IsCaptureSupported)
            {
                await DisplayAlertAsync("Aviso", "La cámara no está disponible", "OK");
                return;
            }

            FileResult? foto = await MediaPicker.Default.CapturePhotoAsync(new MediaPickerOptions
            {
                MaximumWidth = 1024,
                MaximumHeight = 1024,
                CompressionQuality = 80,
                RotateImage = true
            });
            if (foto == null)
                return;

            using Stream archivo = await foto.OpenReadAsync();
            using MemoryStream memoria = new MemoryStream();
            await archivo.CopyToAsync(memoria);
            if (memoria.Length == 0 || memoria.Length > 2 * 1024 * 1024)
            {
                await DisplayAlertAsync("Error", "La foto debe pesar menos de 2 MB", "OK");
                return;
            }

            fotoNueva = memoria.ToArray();
            MostrarFoto(fotoNueva);
        });
    }

    private async void Guardar_Clicked(object? sender, EventArgs e)
    {
        await GuardarContactoAsync(false);
    }

    private async void Actualizar_Clicked(object? sender, EventArgs e)
    {
        await GuardarContactoAsync(true);
    }

    private async Task GuardarContactoAsync(bool actualizar)
    {
        if (actualizar && idContacto == 0)
            return;

        if (string.IsNullOrWhiteSpace(Txt_nombre.Text) ||
            string.IsNullOrWhiteSpace(Txt_telefono.Text) ||
            string.IsNullOrWhiteSpace(Txt_correo.Text) ||
            string.IsNullOrWhiteSpace(Txt_direccion.Text))
        {
            await DisplayAlertAsync("Error", "Ingrese nombre, teléfono, correo y dirección", "OK");
            return;
        }

        int? edad = null;
        if (!string.IsNullOrWhiteSpace(Txt_edad.Text))
        {
            if (!int.TryParse(Txt_edad.Text, out int valor) || valor < 0 || valor > 150)
            {
                await DisplayAlertAsync("Error", "Ingrese una edad entre 0 y 150", "OK");
                return;
            }

            edad = valor;
        }

        ContactoAgenda2 contacto = new ContactoAgenda2
        {
            Nombre = Txt_nombre.Text,
            Telefono = Txt_telefono.Text,
            Correo = Txt_correo.Text,
            Direccion = Txt_direccion.Text,
            Edad = edad,
            Foto = fotoNueva
        };

        await EjecutarAsync(async () =>
        {
            using HttpRequestMessage peticion = CrearPeticion(
                actualizar ? HttpMethod.Put : HttpMethod.Post,
                actualizar ? $"3/{idContacto}" : "1");
            peticion.Content = JsonContent.Create(contacto, options: new JsonSerializerOptions());
            using HttpResponseMessage respuesta = await httpClient.SendAsync(peticion);
            if (!await RevisarRespuestaAsync(respuesta))
                return;

            ContactoAgenda2? guardado = await respuesta.Content.ReadFromJsonAsync<ContactoAgenda2>();
            if (guardado == null || guardado.ID <= 0)
                throw new InvalidOperationException("La API no devolvió el ID del contacto.");

            SeleccionarContacto(guardado.ID);
            fotoNueva = null;
            await DisplayAlertAsync("Aviso", actualizar ? "Contacto actualizado" : "Contacto guardado", "OK");
        });
    }

    private async void Buscar_Clicked(object? sender, EventArgs e)
    {
        if (!int.TryParse(Txt_id.Text, out int id) || id <= 0)
        {
            await DisplayAlertAsync("Error", "Ingrese un ID válido", "OK");
            return;
        }

        Limpiar();
        Txt_id.Text = id.ToString();
        await EjecutarAsync(async () =>
        {
            using HttpRequestMessage peticion = CrearPeticion(HttpMethod.Get, $"2/{id}");
            using HttpResponseMessage respuesta = await httpClient.SendAsync(peticion);
            if (!await RevisarRespuestaAsync(respuesta))
                return;

            ContactoAgenda2? contacto = await respuesta.Content.ReadFromJsonAsync<ContactoAgenda2>();
            if (contacto == null)
                return;

            Txt_nombre.Text = contacto.Nombre;
            Txt_telefono.Text = contacto.Telefono;
            Txt_correo.Text = contacto.Correo;
            Txt_direccion.Text = contacto.Direccion;
            Txt_edad.Text = contacto.Edad?.ToString() ?? "";
            SeleccionarContacto(contacto.ID);
            MostrarFoto(contacto.Foto);
        });
    }

    private async void Eliminar_Clicked(object? sender, EventArgs e)
    {
        if (idContacto == 0)
            return;

        await EjecutarAsync(async () =>
        {
            bool confirmar = await DisplayAlertAsync(
                "Eliminar", $"¿Eliminar el contacto {idContacto}?", "Sí", "Cancelar");
            if (!confirmar)
                return;

            using HttpRequestMessage peticion = CrearPeticion(HttpMethod.Delete, $"4/{idContacto}");
            using HttpResponseMessage respuesta = await httpClient.SendAsync(peticion);
            if (!await RevisarRespuestaAsync(respuesta))
                return;

            Limpiar();
            await DisplayAlertAsync("Aviso", "Contacto eliminado", "OK");
        });
    }

    private async void Compartir_Clicked(object? sender, EventArgs e)
    {
        await EjecutarAsync(async () =>
        {
            using HttpRequestMessage peticion = CrearPeticion(HttpMethod.Get, "5");
            using HttpResponseMessage respuesta = await httpClient.SendAsync(peticion);
            if (!await RevisarRespuestaAsync(respuesta))
                return;

            string texto = await respuesta.Content.ReadAsStringAsync();
            if (texto.Length == 0)
            {
                await DisplayAlertAsync("Aviso", "No hay contactos registrados", "OK");
                return;
            }

            string carpeta = Path.Combine(FileSystem.CacheDirectory, "sharing-root");
            Directory.CreateDirectory(carpeta);
            string archivo = Path.Combine(carpeta, "contactos.txt");
            await File.WriteAllTextAsync(archivo, texto);
            await Share.Default.RequestAsync(new ShareFileRequest
            {
                Title = "Compartir contactos",
                File = new ShareFile(archivo, "text/plain")
            });
        });
    }

    private void Nuevo_Clicked(object? sender, EventArgs e)
    {
        Limpiar();
    }

    private async void Menu_Clicked(object? sender, EventArgs e)
    {
        await Navigation.PushAsync(new MainPage());
    }

    private async void Salir_Clicked(object? sender, EventArgs e)
    {
        string? sesion = token;
        token = null;
        Limpiar();
        Login.IsVisible = Agenda.IsVisible = false;
        if (sesion != null)
        {
            await EjecutarAsync(async () =>
            {
                using HttpRequestMessage peticion = new HttpRequestMessage(HttpMethod.Post, "salir");
                peticion.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sesion);
                using HttpResponseMessage respuesta = await httpClient.SendAsync(peticion);
            });
        }
        await ConsultarConfiguracionAsync();
    }

    private HttpRequestMessage CrearPeticion(HttpMethod metodo, string ruta)
    {
        HttpRequestMessage peticion = new HttpRequestMessage(metodo, ruta);
        peticion.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
        return peticion;
    }

    private async Task<bool> RevisarRespuestaAsync(HttpResponseMessage respuesta)
    {
        if (respuesta.IsSuccessStatusCode)
            return true;

        if (respuesta.StatusCode == HttpStatusCode.Forbidden)
        {
            MostrarBloqueo();
            return false;
        }

        if (respuesta.StatusCode == HttpStatusCode.Unauthorized && token != null)
        {
            token = null;
            Limpiar();
            Agenda.IsVisible = false;
            Login.IsVisible = true;
            await DisplayAlertAsync("Aviso", "Vuelva a ingresar sus credenciales", "OK");
            return false;
        }

        string mensaje = $"La API respondió con el código {(int)respuesta.StatusCode}.";
        if (respuesta.Content.Headers.ContentType?.MediaType == "application/json")
        {
            MensajeApi? detalle = await respuesta.Content.ReadFromJsonAsync<MensajeApi>();
            mensaje = detalle?.Mensaje ?? mensaje;
        }

        await DisplayAlertAsync("Error", mensaje, "OK");
        return false;
    }

    private async Task EjecutarAsync(Func<Task> accion)
    {
        Formulario.IsEnabled = false;
        try
        {
            await accion();
        }
        catch (Exception ex)
        {
            await DisplayAlertAsync("Error", ex.Message, "OK");
        }
        finally
        {
            Formulario.IsEnabled = true;
        }
    }

    private void SeleccionarContacto(int id)
    {
        idContacto = id;
        Txt_id.Text = id == 0 ? "" : id.ToString();
        Lbl_contacto.Text = id == 0 ? "" : $"Contacto seleccionado: {id}";
        Btn_guardar.IsEnabled = id == 0;
        Btn_actualizar.IsEnabled = Btn_eliminar.IsEnabled = id != 0;
    }

    private void Limpiar()
    {
        SeleccionarContacto(0);
        Txt_nombre.Text = Txt_telefono.Text = Txt_correo.Text = Txt_direccion.Text = Txt_edad.Text = "";
        fotoNueva = null;
        MostrarFoto(null);
    }

    private void MostrarFoto(byte[]? foto)
    {
        Img_foto.Source = foto == null ? null : ImageSource.FromStream(() => new MemoryStream(foto));
        Img_foto.IsVisible = foto != null;
        Lbl_foto.IsVisible = foto == null;
    }

    class Configuracion
    {
        public int Permiso { get; set; }
    }

    class Sesion
    {
        public string? Token { get; set; }
    }

    class MensajeApi
    {
        public string? Mensaje { get; set; }
    }

    class ContactoAgenda2
    {
        public int ID { get; set; }
        public string? Nombre { get; set; }
        public string? Telefono { get; set; }
        public string? Correo { get; set; }
        public string? Direccion { get; set; }
        public int? Edad { get; set; }
        public byte[]? Foto { get; set; }
    }
}


