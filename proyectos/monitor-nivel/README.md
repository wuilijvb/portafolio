# Monitor ultrasónico de nivel

Prototipo de Arduino para detectar nivel bajo al medir la distancia entre el sensor y la superficie del líquido. El umbral del sketch es 15 cm. Una lectura válida mayor a 15 cm enciende el LED y el buzzer. Si falta el eco se apagan ambos indicadores.

Abre `monitor_nivel/monitor_nivel.ino` en Arduino IDE. El sketch usa el pin 9 para disparo, el 10 para eco, el 6 para LED y el 7 para buzzer. El monitor serie muestra las lecturas a 9600 baudios.

La [demo web](../../demos/nivel.html) reproduce los estados de medición con un control de distancia.
