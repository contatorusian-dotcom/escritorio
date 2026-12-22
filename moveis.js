// Regras dos móveis, usadas pelo script do escritório, pela camada de cliques e pelo catálogo
const TAMANHOS = [["planta", "arvore"], ["sofa2", "sofa3", "sofa4"], ["sofab2", "sofab", "sofab4"], ["sofap2", "sofap3", "sofap"], ["mesinha", "mesinha3", "mesinha4"], ["divisoria1", "divisoria2", "divisoria", "divisoria4"], ["estante", "estante3"], ["quadro", "quadro3"]];
const outroTamanho = (t, n) => { const f = TAMANHOS.find(f => f.includes(t)); return f && f[f.indexOf(t) + n]; };
const VAZIO = { x: [], n: [], t: 0 };
// O dono grava em "moveis"; quem ele liberar, em "moveiseditor". Vale a versão mais nova
const estadoMoveis = () => !LOCAL() && !COM_LOGIN() ? VAZIO : [WA.state.moveis, WA.state.moveiseditor].filter(m => Array.isArray(m?.x) && Array.isArray(m?.n)).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || VAZIO;
const itensDe = m => [...ORIGINAL.filter(i => !m.x.includes(i[0])), ...m.n].filter(i => Array.isArray(i) && !/^b\d+$/.test(i[0]) && // b…: móveis da planta antiga
   CATALOGO[i[1]] && Number.isInteger(i[2]) && Number.isInteger(i[3]));
const itensAgora = () => itensDe(estadoMoveis());
const mesasAgora = () => itensAgora().filter(i => i[1].startsWith("est") && !i[1].startsWith("estante")).map(([i, , x, y]) => [i, x, y]);
const LOCAL = () => /^http:\/\/localhost[:/]/.test(WA.room.mapURL);
// No link sem login (/_/) a plataforma dá "admin" a todo mundo: lá ninguém edita e vale a planta original
const COM_LOGIN = () => WA.room.id.includes("/@/");
const podeEditar = () => LOCAL() || COM_LOGIN() && WA.player.tags.some(t => t === "admin" || t === "editor");
const nomeVariavel = () => LOCAL() || WA.player.tags.includes("admin") ? "moveis" : "moveiseditor";
async function gravaMoveis(x, n) {
  const a = estadoMoveis();
  await WA.state.saveVariable(nomeVariavel(), { x, n, t: Math.max(Date.now(), (a.t || 0) + 1), a: { x: a.x, n: a.n } });
}
// troca um móvel: novo = null apaga; velho = null adiciona
async function trocaMovel(velho, novo) {
  const m = estadoMoveis(), x = [...m.x], n = m.n.filter(i => i[0] !== velho);
  if (velho && ORIGINAL.some(i => i[0] === velho) && !x.includes(velho)) x.push(velho);
  if (novo) n.push(novo);
  await gravaMoveis(x, n);
}
// Quadros ocupados: chão e frente em separado, para um móvel poder ficar atrás do outro
function ocupacao(itens, menos) {
  const o = new Set();
  for (const [i, t, x, y] of itens) if (i !== menos) for (const [a, b, g1, g2, s] of CATALOGO[t][1]) { const k = (x + a) + "," + (y + b); if (g1) o.add("c" + k); if (g2) o.add("f" + k); if (s) o.add("s" + k); }
  return o;
}
const fixo = (x, y) => x < 0 || y < 0 || x >= LARG || y >= ALT || FIXO[y][x] === "1";
const ENTRADA = (x, y) => x >= 17 && x <= 20 && y >= 30;
function cabe(t, x, y, menos) {
  const o = ocupacao(itensAgora(), menos);
  return CATALOGO[t][1].every(([a, b, g1, g2, s]) => {
    const i = x + a, j = y + b, k = i + "," + j;
    if (i < 0 || j < 0 || i >= LARG || j >= ALT) return false;
    if ((g1 || s) && (fixo(i, j) || o.has("s" + k) || o.has("c" + k) || ENTRADA(i, j))) return false;
    return !(g2 && o.has("f" + k));
  });
}
function movelEm(x, y) {
  const l = itensAgora(), tem = c => l.find(([, t, i, j]) => CATALOGO[t][1].some(q => i + q[0] === x && j + q[1] === y && c(q)));
  return tem(q => q[2] || q[4]) || tem(q => q[3]);
}
