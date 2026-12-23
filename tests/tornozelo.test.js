// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const T = require('../kit/tornozelo.js');
const g = (x) => (x * Math.PI) / 180;
const perto = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} deveria ser ${b}`);

test('motores parados = pé reto', () => {
  const p = T.pePara(0, 0);
  perto(p.ponta, 0); perto(p.lado, 0);
});
test('os dois empurram igual: só a ponta desce, sem inclinar de lado', () => {
  const p = T.pePara(g(20), g(20));
  assert.ok(p.ponta > g(10)); perto(p.lado, 0);
});
test('os dois puxam igual: só a ponta sobe', () => {
  const p = T.pePara(g(-20), g(-20));
  assert.ok(p.ponta < g(-10)); perto(p.lado, 0);
});
test('um empurra e o outro puxa: o pé inclina para o lado, e a ponta quase não mexe', () => {
  const p = T.pePara(g(20), g(-20));
  assert.ok(p.lado > g(12)); assert.ok(Math.abs(p.ponta) < g(3));
});
test('trocar os motores espelha o lado', () => {
  const p = T.pePara(g(25), g(-10)), q = T.pePara(g(-10), g(25));
  perto(p.lado, -q.lado); perto(p.ponta, q.ponta);
});
test('ida e volta: pé -> motores -> pé', () => {
  for (const [a, b] of [[10, 5], [-12, 8], [15, -10], [0, 14]]) {
    const m = T.motoresPara(g(a), g(b)), p = T.pePara(m[0], m[1]);
    perto(p.ponta, g(a)); perto(p.lado, g(b));
  }
});
test('todos os controles do simulador (−30° a 30°) têm resposta', () => {
  for (let a = -30; a <= 30; a += 2) for (let b = -30; b <= 30; b += 2) assert.ok(T.pePara(g(a), g(b)), `${a},${b}`);
});
test('a haste nunca muda de tamanho', () => {
  const p = T.pePara(g(22), g(-9));
  [[1, 22], [-1, -9]].forEach(([s, m]) => {
    const a = T.pontaManivela(s, g(m)), b = T.gira(T.presoNoPe(s), p.ponta, p.lado);
    perto(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), T.G.haste, 1e-8);
  });
});
test('carga na ponta do pé: os dois motores dividem igual', () => {
  const e = T.esforco(0, 0, 10, 0);
  perto(e[0], e[1]); assert.ok(e[0] > 0);
});
test('motor na canela pesa menos no balanço da perna do que no tornozelo', () => {
  assert.ok(T.inerciaMotores(1, false) < T.inerciaMotores(1, true));
});
test('com o pé inclinado de lado, a carga deixa de ser meio a meio', () => {
  const p = T.pePara(g(25), g(-25)), e = T.esforco(p.ponta, p.lado, 1, 0).map(Math.abs), t = e[0] + e[1];
  assert.ok(Math.abs(e[0] / t - 0.5) > 0.03);
});
