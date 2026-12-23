# Playbook: do zero ao simulador funcionando

Da pasta vazia até o pé do robô mexendo na tela. Tempo de leitura curto; cada fase termina com uma conferência.

## O que você vai ter no fim

```
mexa-o-pe-do-robo/
├── kit/
│   ├── index.html      página e estilo
│   ├── tornozelo.js    a conta
│   ├── simulador.js    desenho e controles
│   └── textos.js       textos PT, EN e ES
└── tests/
    └── tornozelo.test.js
```

```mermaid
flowchart LR
  A[Motor A] --> MA[Manivela A] --> HA[Haste A] --> P[Pé]
  B[Motor B] --> MB[Manivela B] --> HB[Haste B] --> P
  P --> R[Ponta e lado]
```

## Fase 1: a geometria

Origem na junta do tornozelo; x para a frente, y para o lado do motor A, z para cima. Medidas de exemplo, em metros:

| Medida | Valor |
|---|---|
| Joelho até o tornozelo | 0,40 |
| Altura dos motores | 0,32 |
| Manivela | 0,040 |
| Haste presa à frente do tornozelo | 0,055 |
| Haste ao lado do centro | 0,050 |

**Pedido para a IA:** "Crie `kit/tornozelo.js` com essas medidas. Escreva `motoresPara(ponta, lado)`: gire o ponto preso no pé e ache, para cada lado, o ângulo da manivela que mantém a haste com o mesmo tamanho. Se não houver solução, devolva null."

**Confira:** `motoresPara(0, 0)` devolve zero para os dois motores.

## Fase 2: a conta ao contrário

**Pedido para a IA:** "Escreva `pePara(a, b)` pelo método de Newton: comece com o pé reto, calcule os motores com `motoresPara`, meça o erro e corrija ponta e lado com a jacobiana. Pare com erro abaixo de 1e-10 ou depois de 30 voltas."

**Confira:** `node --test tests/tornozelo.test.js`. Os testes que não podem faltar:
1. motores iguais → o pé não inclina de lado;
2. motores opostos → o pé inclina de lado e a ponta quase não mexe;
3. ida e volta: pé → motores → pé devolve o mesmo pé;
4. o tamanho da haste não muda em nenhuma posição;
5. todos os valores dos controles, de −30° a 30°, têm resposta.

## Fase 3: o desenho

**Pedido para a IA:** "Desenhe a perna num canvas 2D, sem biblioteca: projete os pontos 3D, pinte as faces de trás para a frente e desenhe as hastes por cima. Motor A verde-água, motor B amarelo, com o nome escrito. Arrastar gira a câmera."

**Confira:** abra `kit/index.html?a=25&b=25&vista=lado`. A ponta tem de descer. Com `b=-25&vista=frente`, o pé tem de inclinar.

## Fase 4: desafio e comparação

- **Desafio:** uma rampa com a ponta 12° para cima e o lado A 9° para baixo. Acertou quando o erro dos dois fica abaixo de 1,5°. "Mostrar a resposta" usa `motoresPara`.
- **Comparação:** modo com um motor em cada eixo do tornozelo. O balanço usa massa × distância do joelho ao quadrado, só dos motores.

**Confira:** `?desafio=2` mostra a rampa verde.

## Fase 5: publicar

Repositório público no GitHub, Pages por Actions (`.github/workflows/pages.yml`) e `git push`. Não há nada para agendar: o kit não tem servidor.

## Se der errado

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| O pé some ou pula | a haste não alcança aquela posição | diminua o limite dos controles ou aumente a manivela |
| Empurrar faz a ponta subir | a haste está presa atrás do tornozelo | não é erro: é outra geometria; ajuste os textos |
| Faces aparecem na ordem errada | peças grandes se cruzam | divida a peça em partes menores |
