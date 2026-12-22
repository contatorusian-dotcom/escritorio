// Gerado junto com o mapa: paredes e objetos fixos (1), catálogo de móveis e móveis da planta original
const LARG = 38, ALT = 34, COLUNAS = 64;
const FIXO = ["11111111111111111111111111111111111111","11111111111111111111111111111111111111","11111111111111111111111111111111111111","10000000000001000000100000000010000001","10000000000001000000100000000010000001","10000000000001011110100000000010000001","10000000000001011110100000000010000001","10000000000001000000100000000010000001","10000000000001000000100000000010000001","10000000000001000000100000000010000001","11111001111111001111110011111111001111","11111001111111001111110011111111001111","11111001111111001111110011111111001111","10000000000000000000000000000000000001","10000000000000011111111000000000000001","10000000000000011111111000000000000001","10000000000000011111111000000000000001","10000000000000110000000000000000000001","10000000000000110000000000000000000001","10000000000000000000001100000000000001","10000000000000000000000000000000000001","10000000000000100000000000000000000001","10000000000000000000001100000000000001","10000000000000000000000000000000000001","11111110011111000000000011001111111111","11111110011111000000000011001111111111","11111110011111000000000011001111111111","11111110000001000000000010000000100001","10000000000001000010000010000000000001","10000000000001000111100010000000000001","10000000000011000000000010000000000001","10000000000001000000000010000000000001","10000000000001000000000010000000000001","11111111111111111111111111111111111111"];
const CATALOGO = {"planta":["Vaso de planta",[[0,-1,0,2,0],[0,0,3,0,1]]],"arvore":["Árvore",[[0,-1,0,4,0],[0,0,5,0,1]]],"sofa2":["Sofá de 2 lugares",[[0,-1,0,6,0],[1,-1,0,7,0],[0,0,8,0,1],[1,0,9,0,1]]],"sofa3":["Sofá de 3 lugares",[[0,-1,0,10,0],[1,-1,0,11,0],[2,-1,0,12,0],[0,0,13,0,1],[1,0,14,0,1],[2,0,15,0,1]]],"sofab":["Sofá claro",[[0,-1,0,16,0],[1,-1,0,17,0],[2,-1,0,18,0],[0,0,19,0,1],[1,0,20,0,1],[2,0,21,0,1]]],"sofa4":["Sofá de 4 lugares",[[0,-1,0,10,0],[1,-1,0,22,0],[2,-1,0,23,0],[3,-1,0,12,0],[0,0,24,0,1],[1,0,25,0,1],[2,0,26,0,1],[3,0,27,0,1]]],"sofab2":["Sofá claro pequeno",[[0,-1,0,28,0],[1,-1,0,29,0],[0,0,30,0,1],[1,0,31,0,1]]],"sofab4":["Sofá claro grande",[[0,-1,0,16,0],[1,-1,0,32,0],[2,-1,0,33,0],[3,-1,0,18,0],[0,0,34,0,1],[1,0,35,0,1],[2,0,36,0,1],[3,0,37,0,1]]],"sofap2":["Sofá grafite pequeno",[[0,-1,0,38,0],[1,-1,0,39,0],[0,0,40,0,1],[1,0,41,0,1]]],"sofap3":["Sofá grafite médio",[[0,-1,0,42,0],[1,-1,0,43,0],[2,-1,0,44,0],[0,0,45,0,1],[1,0,46,0,1],[2,0,47,0,1]]],"sofap":["Sofá grafite",[[0,-1,0,42,0],[1,-1,0,48,0],[2,-1,0,49,0],[3,-1,0,44,0],[0,0,50,0,1],[1,0,51,0,1],[2,0,52,0,1],[3,0,53,0,1]]],"mesinha":["Mesa de centro",[[0,0,54,0,1],[1,0,55,0,1]]],"mesinha3":["Mesa de centro média",[[0,0,56,0,1],[1,0,57,0,1],[2,0,58,0,1]]],"mesinha4":["Mesa de centro grande",[[0,0,59,0,1],[1,0,60,0,1],[2,0,61,0,1],[3,0,62,0,1]]],"mesa":["Mesa com banquetas",[[1,-1,0,63,0],[0,0,64,0,0],[1,0,65,0,1],[2,0,66,0,0]]],"gamer":["Cadeira gamer",[[0,-1,0,67,0],[0,0,68,69,0]]],"cinza":["Cadeira cinza",[[0,-1,0,67,0],[0,0,70,71,0]]],"gamere":["Cadeira virada para a direita",[[0,-1,0,72,0],[0,0,73,0,0]]],"gamerd":["Cadeira virada para a esquerda",[[0,-1,0,74,0],[0,0,75,0,0]]],"est0":["Estação de trabalho",[[0,-1,0,78,0],[1,-1,0,81,0],[2,-1,0,86,0],[0,0,87,0,1],[1,0,92,0,1],[2,0,97,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"est1":["Estação 1",[[0,-1,0,103,0],[1,-1,0,106,0],[2,-1,0,111,0],[0,0,112,0,1],[1,0,92,0,1],[2,0,117,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"est2":["Estação 2",[[0,-1,0,120,0],[1,-1,0,123,0],[2,-1,0,128,0],[0,0,129,0,1],[1,0,92,0,1],[2,0,97,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"est3":["Estação 3",[[0,-1,0,130,0],[1,-1,0,133,0],[2,-1,0,111,0],[0,0,134,0,1],[1,0,92,0,1],[2,0,117,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"est4":["Estação 4",[[0,-1,0,137,0],[1,-1,0,140,0],[2,-1,0,145,0],[0,0,148,0,1],[1,0,92,0,1],[2,0,97,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"est5":["Estação 5",[[0,-1,0,149,0],[1,-1,0,152,0],[2,-1,0,111,0],[0,0,153,0,1],[1,0,92,0,1],[2,0,117,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"estm":["Estação de madeira",[[0,-1,0,156,0],[1,-1,0,159,0],[2,-1,0,164,0],[0,0,167,0,1],[1,0,172,0,1],[2,0,177,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"este":["Estação de edição",[[0,-1,0,182,0],[1,-1,0,187,0],[2,-1,0,192,0],[0,0,193,0,1],[1,0,92,0,1],[2,0,198,0,1],[0,1,98,0,0],[1,1,99,69,0],[2,1,100,0,0]]],"divisoria1":["Divisória pequena",[[0,-1,0,199,0],[0,0,200,0,1]]],"divisoria2":["Divisória média",[[0,-1,0,199,0],[0,0,201,0,1],[0,1,202,0,1]]],"divisoria":["Divisória com plantas",[[0,-1,0,199,0],[0,0,201,0,1],[0,1,203,0,1],[0,2,204,0,1]]],"divisoria4":["Divisória grande",[[0,-1,0,199,0],[0,0,201,0,1],[0,1,203,0,1],[0,2,205,0,1],[0,3,200,0,1]]],"puff":["Puff",[[0,0,206,0,1]]],"luminaria":["Luminária",[[0,-1,0,207,0],[0,0,208,0,1]]],"estante":["Estante de livros",[[0,-1,0,209,0],[1,-1,0,210,0],[0,0,211,0,1],[1,0,212,0,1]]],"estante3":["Estante de livros grande",[[0,-1,0,209,0],[1,-1,0,213,0],[2,-1,0,214,0],[0,0,211,0,1],[1,0,215,0,1],[2,0,216,0,1]]],"quadro":["Quadro branco",[[0,-1,0,217,0],[1,-1,0,218,0],[0,0,219,0,1],[1,0,220,0,1]]],"quadro3":["Quadro branco grande",[[0,-1,0,217,0],[1,-1,0,221,0],[2,-1,0,222,0],[0,0,219,0,1],[1,0,223,0,1],[2,0,224,0,1]]],"agua":["Bebedouro",[[0,-1,0,225,0],[0,0,226,0,1]]],"pingue":["Mesa de pingue-pongue",[[1,-1,0,227,0],[2,-1,0,228,0],[0,0,231,0,1],[1,0,234,0,1],[2,0,238,0,1],[3,0,239,0,1],[0,1,240,0,1],[1,1,241,0,1],[2,1,242,0,1],[3,1,243,0,1]]],"softbox":["Luz de estúdio",[[0,-1,0,244,0],[0,0,245,0,1]]],"camera":["Câmera",[[0,-1,0,248,0],[0,0,249,0,1]]],"cinegrafista":["Cinegrafista",[[0,-1,0,252,0],[0,0,255,0,1]]],"apresentador":["Sofá com apresentador",[[0,-1,0,16,0],[1,-1,0,258,0],[2,-1,0,18,0],[0,0,19,0,1],[1,0,261,0,1],[2,0,21,0,1]]],"mala":["Mala de equipamento",[[0,0,262,0,1]]]};
const ORIGINAL = [["b0","apresentador",4,4],["b1","softbox",2,5],["b2","softbox",8,5],["b3","camera",5,7],["b4","cinegrafista",5,8],["e1","este",10,5],["b6","mala",12,8],["b7","arvore",1,3],["b8","planta",1,9],["b9","gamere",14,5],["b10","gamerd",19,5],["b11","gamere",14,6],["b12","gamerd",19,6],["b13","planta",14,9],["b14","planta",19,9],["s1","estm",21,5],["s2","estm",24,5],["s3","estm",27,5],["b18","planta",21,9],["b19","planta",29,9],["b20","sofap",32,4],["b21","mesinha",33,6],["b22","gamere",31,6],["b23","gamerd",36,6],["b24","arvore",31,4],["b25","arvore",36,4],["b26","planta",36,9],["b27","divisoria",1,15],["b28","divisoria",5,15],["b29","divisoria",9,15],["b30","divisoria",13,15],["c1","est0",2,15],["c2","est2",6,15],["c3","est4",10,15],["b34","divisoria",1,20],["b35","divisoria",5,20],["b36","divisoria",9,20],["b37","divisoria",13,20],["c4","est1",2,20],["c5","est3",6,20],["c6","est5",10,20],["b41","divisoria",24,15],["b42","divisoria",28,15],["b43","divisoria",32,15],["b44","divisoria",36,15],["o1","est1",25,15],["o2","est3",29,15],["o3","est5",33,15],["b48","divisoria",24,20],["b49","divisoria",28,20],["b50","divisoria",32,20],["b51","divisoria",36,20],["o4","est2",25,20],["o5","est4",29,20],["o6","est0",33,20],["b55","sofa2",16,24],["b56","sofa2",20,24],["b57","planta",18,24],["b58","planta",19,24],["b59","mesinha",18,26],["b60","sofa2",14,30],["b61","sofa2",22,30],["b62","arvore",14,26],["b63","arvore",23,26],["b64","planta",14,32],["b65","planta",23,32],["b66","mesa",2,30],["b67","pingue",6,30],["b68","planta",1,32],["b69","planta",12,32],["b70","gamer",29,29],["b71","cinza",31,29],["b72","gamer",33,29],["b73","cinza",35,29],["b74","gamer",29,31],["b75","cinza",31,31],["b76","gamer",33,31],["b77","cinza",35,31],["b78","arvore",25,28],["b79","planta",25,32],["b80","planta",36,32]];
// Regras dos móveis, usadas pelo script do escritório, pela camada de cliques e pelo catálogo
const TAMANHOS = [["planta", "arvore"], ["sofa2", "sofa3", "sofa4"], ["sofab2", "sofab", "sofab4"], ["sofap2", "sofap3", "sofap"], ["mesinha", "mesinha3", "mesinha4"], ["divisoria1", "divisoria2", "divisoria", "divisoria4"], ["estante", "estante3"], ["quadro", "quadro3"]];
const outroTamanho = (t, n) => { const f = TAMANHOS.find(f => f.includes(t)); return f && f[f.indexOf(t) + n]; };
const VAZIO = { x: [], n: [], t: 0 };
// O dono grava em "moveis"; quem ele liberar, em "moveiseditor". Vale a versão mais nova
const estadoMoveis = () => !LOCAL() && !COM_LOGIN() ? VAZIO : [WA.state.moveis, WA.state.moveiseditor].filter(m => Array.isArray(m?.x) && Array.isArray(m?.n)).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || VAZIO;
const itensDe = m => [...ORIGINAL.filter(i => !m.x.includes(i[0])), ...m.n].filter(i => Array.isArray(i) && CATALOGO[i[1]] && Number.isInteger(i[2]) && Number.isInteger(i[3]));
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
/* Escritório Hype Sales: objetos que funcionam dentro do WorkAdventure */
const som = f => WA.sound.loadSound(f);
let avisoAberto; // convite da Arena; some ao chegar em outro objeto, para o ESPAÇO valer para ele
const tiraConvite = () => { avisoAberto?.remove(); avisoAberto = undefined; };

// Iguais às de metas.js
const METAS = [
  ["2027-01", "Até janeiro", 5, 6500], ["2027-03", "Março", 35, 91000], ["2027-04", "Abril", 43, 111800], ["2027-05", "Maio", 53, 137800],
  ["2027-06", "Junho", 65, 169000], ["2027-07", "Julho", 75, 195000], ["2027-08", "Agosto", 84, 218400], ["2027-09", "Setembro", 92, 239200],
  ["2027-10", "Outubro", 100, 260000], ["2027-11", "Novembro", 107, 278200], ["2027-12", "Dezembro", 113, 293800]
];
const metaAtual = () => { const d = new Date(), m = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); return METAS.find(x => x[0] >= m) || METAS.at(-1); };


function acao(area, message, callback) {
  let msg;
  WA.room.area.onEnter(area).subscribe(() => { tiraConvite(); msg?.remove(); msg = WA.ui.displayActionMessage({ message, callback }); });
  WA.room.area.onLeave(area).subscribe(({ reason }) => { msg?.remove(); msg = undefined; if (reason !== "initial") fecha(); });
}
const dia = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
// Iguais às de dados.js
const SALAS = { "Recepção": [19, 31.5], "Sala dos sócios": [25.5, 9.5], "Sala de reunião": [17, 8.5], "Sala do cliente": [33.5, 8.5], "Estúdio": [8.5, 8.5], "Comercial": [7.5, 18.8], "Operação": [30.5, 18.8], "Café do Pico": [4.5, 28.7], "Arena": [27.5, 28.7] };
let aberta = false;
const fecha = () => { if (aberta) { aberta = false; WA.ui.modal.closeModal(); } };
const janela = async (src, title, position = "right") => {
  if (aberta) { fecha(); await new Promise(r => setTimeout(r, 300)); } // troca uma janela pela outra
  aberta = true;
  WA.ui.modal.openModal({ src: new URL(src, WA.room.mapURL).href, title, allowApi: true, position, allow: "autoplay; clipboard-write" }, () => { aberta = false; });
};

async function festa(texto) {
  const pagina = await WA.ui.website.open({
    url: "festa.html#" + encodeURIComponent(texto), visible: true, allowApi: false,
    position: { vertical: "top", horizontal: "middle" }, size: { width: "min(720px, 92vw)", height: "190px" }, margin: { top: "80px" }
  });
  setTimeout(() => pagina.close(), 6500);
}

WA.onInit().then(() => {
  // No espaço próprio (link com /@/) só entra quem fez login: a conta guarda nome, boneco, mesa e lugar
  if (WA.room.id.includes("/@/") && !WA.player.isLogged) { WA.nav.goToLogin(); return; }

  // Um boneco por pessoa: quando ela abre de novo, a aba antiga sai da sala
  const eu = { u: WA.player.uuid || WA.player.id, t: Date.now(), n: Math.random() };
  let saindo = false;
  WA.event.on("entrei").subscribe(({ data: d }) => {
    if (saindo || !eu.u || d?.u !== eu.u || d.n === eu.n || d.t < eu.t || (d.t === eu.t && d.n < eu.n)) return;
    saindo = true;
    WA.nav.goToPage(new URL("saiu.html", WA.room.mapURL).href + "#" + encodeURIComponent(WA.room.id));
  });
  WA.event.broadcast("entrei", eu);

  // Volta para onde parou na última vez
  let ultima = WA.player.state.lugar3; // mudar o nome quando a planta mudar
  const voltar = ultima && Number.isFinite(ultima.x) && Number.isFinite(ultima.y) ? WA.player.teleport(ultima.x, ultima.y) : Promise.resolve();
  voltar.catch(() => {}).then(() => setInterval(async () => {
    if (saindo) return;
    const { x, y } = await WA.player.getPosition();
    if (ultima && ultima.x === x && ultima.y === y) return;
    ultima = { x, y };
    WA.player.state.saveVariable("lugar3", ultima, { persist: true, scope: "room" });
  }, 1000));

  // O contorno do boneco mostra o status do dia escolhido em "Hoje"
  const CORES = { livre: [198, 244, 50], call: [255, 107, 94], foco: [111, 195, 255], pausa: [255, 184, 77] };
  const contorno = () => { const s = WA.player.state.status, c = s?.d === dia() && CORES[s.e]; c ? WA.player.setOutlineColor(...c) : WA.player.removeOutlineColor(); };
  contorno();
  WA.player.state.onVariableChange("status").subscribe(contorno);

  const sino = som("sino.wav"), chamada = som("chamada.wav"), cafe = som("cafe.wav");

  acao("sino", "Aperte ESPAÇO para tocar o sino de vendas", () => {
    WA.event.broadcast("sino", WA.player.name);
    janela("venda.html", "Sino de vendas");
  });
  acao("meta", "Aperte ESPAÇO para ver a nossa meta", () => janela("meta.html", "Nossa meta"));
  acao("dinheiro", "Aperte ESPAÇO para ver quanto falta para a meta", () => janela("meta.html", "Nossa meta"));

  // A pilha de dinheiro cresce conforme a meta de clientes avança
  const pilha = () => {
    const parte = (Number(WA.state.clientes) || 0) / metaAtual()[2], n = parte >= 1 ? 4 : parte >= .66 ? 3 : parte >= .33 ? 2 : 1;
    for (let i = 1; i <= 4; i++) i === n ? WA.room.showLayer("dinheiro" + i) : WA.room.hideLayer("dinheiro" + i);
  };
  pilha();
  WA.state.onVariableChange("clientes").subscribe(pilha);
  acao("ranking", "Aperte ESPAÇO para ver o ranking completo", () => janela("venda.html#ver", "Ranking"));
  acao("mural", "Aperte ESPAÇO para ler ou escrever no mural", () => janela("mural.html", "Mural do time"));
  acao("metodo", "Aperte ESPAÇO para ver o Método TOPO", () => janela("metodo.html", "Método TOPO"));
  acao("fliperama", "Aperte ESPAÇO para jogar Rumo ao Topo", () => janela("jogo.html", "Rumo ao Topo", "center"));
  acao("cafe", "Aperte ESPAÇO para tomar um café", () => {
    cafe.play({ volume: 0.4 });
    WA.player.setOutlineColor(198, 244, 50);
    setTimeout(contorno, 60000);
  });

  // Ilhas da operação: abrem o painel do vendedor em outra aba
  for (const [area, nome, url] of [
    ["mercadolivre", "Mercado Livre", "https://www.mercadolivre.com.br/vendas"],
    ["shopee", "Shopee", "https://seller.shopee.com.br"],
    ["amazon", "Amazon", "https://sellercentral.amazon.com.br"],
    ["tiktok", "TikTok Shop", "https://seller-br.tiktok.com"]
  ]) acao(area, `Aperte ESPAÇO para abrir o painel: ${nome}`, () => WA.nav.openTab(url));

  // Mesas: cada pessoa põe nome, função, cor, item e recado. Elas acompanham os móveis: podem mudar de lugar, sumir ou surgir
  const areas = new Map();
  function mesa(id, x, y) {
    const nome = "mesa-" + id, feita = areas.get(id);
    if (feita) { feita.x = x * 32; feita.y = (y + 1) * 32; return; }
    areas.set(id, WA.room.area.create({ name: nome, x: x * 32, y: (y + 1) * 32, width: 96, height: 64 }));
    let msg;
    WA.room.area.onEnter(nome).subscribe(() => {
      if (!mesasAgora().some(m => m[0] === id)) return;
      const m = (WA.state.mesas || {})[id];
      tiraConvite();
      msg?.remove();
      msg = WA.ui.displayActionMessage({
        message: m ? `Mesa de ${m.n}${m.g ? ", " + m.g : ""}${m.r ? ": " + m.r : ""}. ESPAÇO para abrir` : "Mesa livre. Aperte ESPAÇO para colocar seu nome",
        callback: () => janela("mesa.html#" + id, "Mesa")
      });
    });
    WA.room.area.onLeave(nome).subscribe(({ reason }) => { msg?.remove(); msg = undefined; if (reason !== "initial") fecha(); });
  }
  // As placas de cada fileira só são carregadas quando alguém ocupa uma mesa dela
  let criadas = {};
  const placas = () => {
    const t = WA.state.mesas || {}, fileiras = {}, novas = {};
    for (const [id, x, y] of mesasAgora()) if (t[id]) (fileiras[(x < 19 ? "a" : "b") + y] ||= []).push([id, x, y]);
    for (const l of Object.values(fileiras)) {
      const y = l[0][2], xs = l.map(m => m[1]), x = Math.min(...xs), fim = Math.max(...xs) + 3;
      novas["placas-" + l.map(m => m.join("_")).join("-")] = { url: "placas.html#" + l.map(m => m[0]).join(), position: { x: x * 32, y: y * 32 + 17, width: (fim - x) * 32, height: 14 } };
    }
    for (const n in criadas) if (!novas[n]) WA.room.website.delete(n).catch(() => {});
    for (const n in novas) if (!criadas[n]) WA.room.website.create({ name: n, ...novas[n], visible: true, allowApi: true, origin: "map", scale: 1 });
    criadas = novas;
  };
  // Móveis: só redesenha os quadros que mudaram em relação ao que está na tela
  const quadros = l => {
    const q = { moveis: new Map(), moveisacima: new Map(), colisoes: new Map() };
    for (const [, t, x, y] of l) for (const [a, b, g1, g2, s] of CATALOGO[t][1]) {
      const k = (x + a) + "," + (y + b);
      if (g1) q.moveis.set(k, g1); if (g2) q.moveisacima.set(k, g2); if (s) q.colisoes.set(k, 1);
    }
    return q;
  };
  let tela = quadros(ORIGINAL);
  const moveis = () => {
    const l = itensAgora(), nova = quadros(l), muda = [];
    for (const layer in nova) for (const k of new Set([...tela[layer].keys(), ...nova[layer].keys()])) if (tela[layer].get(k) !== nova[layer].get(k)) {
      const [x, y] = k.split(",").map(Number);
      muda.push({ x, y, tile: nova[layer].get(k) || null, layer });
    }
    if (muda.length) WA.room.setTiles(muda);
    tela = nova;
    const m = mesasAgora();
    m.forEach(i => mesa(...i));
    for (const [id, a] of areas) if (!m.some(i => i[0] === id)) a.y = -999 * 32; // mesa apagada: a área sai do mapa
    placas();
  };
  moveis();
  for (const v of ["moveis", "moveiseditor"]) WA.state.onVariableChange(v).subscribe(moveis);
  WA.state.onVariableChange("mesas").subscribe(placas);

  // Camada transparente que recebe o duplo clique. No celular um toque já anda, então ela só entra para mexer nos móveis
  const toque = matchMedia("(pointer: coarse)").matches;
  const camada = WA.room.website.create({ name: "camada", url: "camada.html", position: { x: 0, y: 0, width: LARG * 32, height: ALT * 32 }, visible: !toque, allowApi: true, origin: "map", scale: 1 });
  let volta;
  WA.player.state.onVariableChange("camadaFora").subscribe(v => { if (!v || toque) return; camada.visible = false; clearTimeout(volta); volta = setTimeout(() => { camada.visible = true; }, v.ms); });
  WA.player.state.onVariableChange("pondo").subscribe(v => { if (toque) { camada.visible = true; if (!v) setTimeout(() => { camada.visible = false; }, 8000); } });
  WA.player.state.onVariableChange("catalogo").subscribe(v => { if (v) janela("moveis.html", "Decorar"); });
  if (podeEditar()) WA.ui.actionBar.addButton({ id: "decorar", label: "Decorar", toolTip: "Adicionar, mover e apagar móveis", callback: () => janela("moveis.html", "Decorar") });

  WA.ui.actionBar.addButton({ id: "mesa", label: "Minha mesa", toolTip: "Ir para a sua mesa", callback: () => {
    const m = mesasAgora().find(m => m[0] === WA.player.state.mesa);
    if (m) WA.player.teleport((m[1] + 1.5) * 32, (m[2] + 1.5) * 32);
    else { const a = WA.ui.displayActionMessage({ message: "Você ainda não tem mesa. Pare em uma cadeira livre e aperte ESPAÇO", callback: () => {} }); setTimeout(() => a.remove(), 6000); }
  } });

  // Avisos que chegam para todo mundo
  WA.event.on("sino").subscribe(({ data }) => { sino.play({ volume: 0.6 }); festa(String(data).slice(0, 40) + " tocou o sino!"); });
  WA.event.on("venda").subscribe(({ data }) => { chamada.play({ volume: 0.5 }); festa(String(data).slice(0, 80)); });
  WA.event.on("reuniao").subscribe(({ data }) => {
    chamada.play({ volume: 0.5 });
    tiraConvite();
    if (Date.now() - (WA.player.state.chamou || 0) < 5000) return; // quem chamou já foi para a Arena
    const m = avisoAberto = WA.ui.displayActionMessage({
      message: `${String(data).slice(0, 40)} chamou todos para a Arena. Aperte ESPAÇO para ir`,
      callback: () => WA.player.teleport(SALAS.Arena[0] * 32, SALAS.Arena[1] * 32)
    });
    setTimeout(() => { if (avisoAberto === m) tiraConvite(); }, 25000);
  });

  // Agenda: avisa 5 minutos antes e na hora
  const avisados = new Set();
  const agenda = () => {
    const agora = new Date(), util = agora.getDay() % 6 > 0;
    for (const a of Array.isArray(WA.state.agenda) ? WA.state.agenda : []) {
      if (a.u ? !util || a.d > dia() : a.d !== dia()) continue;
      const falta = (new Date(dia() + "T" + a.h) - agora) / 60000, fase = falta > 0 && falta <= 5 ? "antes" : falta <= 0 && falta > -2 ? "hora" : "", k = a.i + dia() + fase;
      if (!fase || avisados.has(k)) continue;
      avisados.add(k);
      chamada.play({ volume: 0.5 });
      tiraConvite();
      const [x, y] = SALAS[a.s] || SALAS.Arena, m = avisoAberto = WA.ui.displayActionMessage({
        message: `${a.t} ${fase === "hora" ? "começa agora" : "começa em " + Math.ceil(falta) + " min"}: ${a.s}. Aperte ESPAÇO para ir`,
        callback: () => WA.player.teleport(x * 32, y * 32)
      });
      setTimeout(() => { if (avisoAberto === m) tiraConvite(); }, 25000);
    }
  };
  agenda();
  setInterval(agenda, 15000);
  WA.state.onVariableChange("agenda").subscribe(agenda);

  WA.ui.actionBar.addButton({ id: "hoje", label: "Hoje", toolTip: "Status, foco, agenda e links do time", callback: () => janela("hoje.html", "Hoje") });
  WA.ui.actionBar.addButton({ id: "ir", label: "Ir para", toolTip: "Mudar de sala na hora", bgColor: "#C6F432", textColor: "#101114", callback: () => janela("ir.html", "Ir para") });

  WA.room.area.onEnter("recepcao").subscribe(() => {
    if (WA.player.state.visitou) return;
    WA.player.state.saveVariable("visitou", true, { persist: true, scope: "room" });
    festa("Boas-vindas, " + WA.player.name);
    const dica = WA.ui.displayActionMessage({ message: "Para andar até um lugar, dê dois cliques nele. No celular, toque no lugar", callback: () => {} });
    setTimeout(() => dica.remove(), 15000);
  });
}).catch(e => console.error("Escritório Hype:", e));
