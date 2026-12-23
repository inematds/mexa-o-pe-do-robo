# Playbook: de cero a un simulador que funciona

Desde una carpeta vacía hasta ver el pie del robot moverse en la pantalla. La lectura es breve y cada fase termina con una comprobación.

## Lo que tendrás al final

```
mexa-o-pe-do-robo/
├── kit/
│   ├── index.html      página y estilo
│   ├── tornozelo.js    cálculo
│   ├── simulador.js    dibujo y controles
│   └── textos.js       textos en PT, EN y ES
└── tests/
    └── tornozelo.test.js
```

```mermaid
flowchart LR
  A[Motor A] --> MA[Manivela A] --> HA[Varilla A] --> P[Pie]
  B[Motor B] --> MB[Manivela B] --> HB[Varilla B] --> P
  P --> R[Punta y lado]
```

## Fase 1: la geometría

El origen está en la articulación del tobillo. El eje x apunta hacia delante, el eje y hacia el lado del motor A y el eje z hacia arriba. Medidas de ejemplo en metros:

| Medida | Valor |
|---|---|
| Distancia de la rodilla al tobillo | 0,40 |
| Altura de los motores | 0,32 |
| Manivela | 0,040 |
| Distancia del tobillo al punto de anclaje delantero de la varilla | 0,055 |
| Distancia lateral de la varilla al centro | 0,050 |

**Pedido para la IA:** «Crea `kit/tornozelo.js` con estas medidas. Escribe `motoresPara(ponta, lado)`: gira el punto de anclaje en el pie y encuentra, para cada lado, el ángulo de la manivela que mantiene constante la longitud de la varilla. Si no hay solución, devuelve null».

**Comprueba:** `motoresPara(0, 0)` devuelve cero para los dos motores.

## Fase 2: el cálculo inverso

**Pedido para la IA:** «Escribe `pePara(a, b)` con el método de Newton: empieza con el pie recto, calcula los ángulos de los motores con `motoresPara`, mide el error y corrige los ángulos de la punta y del lado con la matriz jacobiana. Detente cuando el error sea inferior a 1e-10 o tras 30 iteraciones».

**Comprueba:** `node --test tests/tornozelo.test.js`. Pruebas imprescindibles:

1. motores con ángulos iguales → el pie no se inclina hacia un lado;
2. motores con ángulos opuestos → el pie se inclina hacia un lado y la punta apenas se mueve;
3. ida y vuelta: pie → motores → pie devuelve la posición original del pie;
4. la longitud de la varilla se mantiene en todas las posiciones;
5. todos los valores de los controles, de −30° a 30°, tienen solución.

## Fase 3: el dibujo

**Pedido para la IA:** «Dibuja la pierna en un canvas 2D sin usar bibliotecas: proyecta los puntos 3D, pinta las caras de atrás hacia delante y dibuja las varillas por encima. Usa verde agua para el motor A y amarillo para el motor B, y escribe el nombre de cada uno. Permite girar la cámara al arrastrar».

**Comprueba:** abre `kit/index.html?lang=es&a=25&b=25&vista=lado`. La punta debe bajar. Con `b=-25&vista=frente`, el pie debe inclinarse hacia un lado.

## Fase 4: desafío y comparación

- **Desafío:** una rampa con la punta 12° hacia arriba y el lado A 9° hacia abajo. Superas el desafío cuando ambos errores son inferiores a 1,5°. «Mostrar la respuesta» usa `motoresPara`.
- **Comparación:** modo con un motor en cada eje del tobillo. Para comparar la inercia, se calcula, solo para los motores, la masa × el cuadrado de la distancia a la rodilla.

**Comprueba:** `?lang=es&desafio=2` muestra la rampa verde.

## Fase 5: publicar

Repositorio público en GitHub, Pages mediante Actions (`.github/workflows/pages.yml`) y `git push`. El kit no tiene servidor, así que no hay nada que programar.

## Si algo falla

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| El pie desaparece o da un salto | la varilla no alcanza esa posición | reduce el rango de los controles o alarga la manivela |
| Al empujar, la punta sube | la varilla está anclada detrás del tobillo | ajusta los textos para reflejar esa geometría |
| Las caras aparecen en el orden equivocado | se cruzan piezas grandes | divide la pieza en partes más pequeñas |