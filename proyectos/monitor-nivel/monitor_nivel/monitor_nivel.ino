const int trig   = 9;
const int echo   = 10;
const int led    = 6;
const int buzzer = 7;

const int limite = 15;

#define NOTE_C5  523
#define NOTE_D5  587
#define NOTE_E5  659
#define NOTE_F5  698
#define NOTE_G5  784

int melodia[] = {
  NOTE_E5, NOTE_E5, NOTE_E5,
  NOTE_E5, NOTE_E5, NOTE_E5,
  NOTE_E5, NOTE_G5, NOTE_C5, NOTE_D5, NOTE_E5,
  NOTE_F5, NOTE_F5, NOTE_F5, NOTE_F5,
  NOTE_F5, NOTE_E5, NOTE_E5, NOTE_E5, NOTE_E5,
  NOTE_E5, NOTE_D5, NOTE_D5, NOTE_E5, NOTE_D5, NOTE_G5
};

int duraciones[] = {
  8, 8, 4,
  8, 8, 4,
  8, 8, 8, 8, 2,
  8, 8, 8, 8,
  8, 8, 8, 16, 16,
  8, 8, 8, 8, 4, 4
};

const int totalNotas = sizeof(melodia) / sizeof(melodia[0]);
int notaActual = 0;

void setup() {
  Serial.begin(9600);
  pinMode(trig, OUTPUT);
  pinMode(echo, INPUT);
  pinMode(led, OUTPUT);
  pinMode(buzzer, OUTPUT);
}

void loop() {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);

  long tiempo = pulseIn(echo, HIGH, 30000);
  float distancia = tiempo * 0.0343 / 2.0;

  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");

  bool nivelBajo = (tiempo > 0 && distancia > limite);
  digitalWrite(led, nivelBajo ? HIGH : LOW);

  if (nivelBajo) {
    int duracionNota = 1000 / duraciones[notaActual];
    tone(buzzer, melodia[notaActual], duracionNota);

    delay(duracionNota * 1.30);
    noTone(buzzer);

    notaActual++;
    if (notaActual >= totalNotas) {
      notaActual = 0;
      delay(500); 
    }
  } else {
    noTone(buzzer);
    notaActual = 0;
    delay(300);
  }
}