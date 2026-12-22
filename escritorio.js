// Gerado junto com o mapa: paredes e objetos fixos (1), catálogo de móveis e móveis da planta original
const LARG = 38, ALT = 34, COLUNAS = 64;
const FIXO = ["11111111111111111111111111111111111111","11111111111111111111111111111111111111","11111111111111111111111111111111111111","10000000000001000000100000000010000001","10000000000001000000100000000010000001","10000000000001011110100000000010000001","10000000000001011110100000000010000001","10000000000001000000100000000010000001","10000000000001000000100000000010000001","10000000000001000000100000000010000001","11111001111111001111110011111111001111","11111001111111001111110011111111001111","11111001111111001111110011111111001111","10000000000000000000000000000000000001","10000000000000011111111000000000000001","10000000000000011111111000000000000001","10000000000000011111111000000000000001","10000000000000000000000000000000000001","10000000000000000000001100000000000001","10000000000000010000001100000000000001","10000000000000000000000000000000000001","10000000000000000000000000000000000001","10000000000000000000000000000000000001","10000000000000000000000000000000000001","11111110011111000000000011001111111111","11111110011111000000000011001111111111","11111110011111000000000011001111111111","11111110000001000000000010000000100001","10000000000001000010000010000000000001","10000000000001000111100010000000000001","10000000000011000000000010000000000001","10000000000001000000000010000000000001","10000000000001000000000010000000000001","11111111111111111111111111111111111111"];
const CATALOGO = {"planta":["Vaso de planta",[[0,-1,0,2,0],[0,0,3,0,1]]],"arvore":["Árvore",[[0,-1,0,4,0],[0,0,5,0,1]]],"sofa2":["Sofá de 2 lugares",[[0,-1,0,6,0],[1,-1,0,7,0],[0,0,8,0,1],[1,0,9,0,1]]],"sofa3":["Sofá de 3 lugares",[[0,-1,0,10,0],[1,-1,0,11,0],[2,-1,0,12,0],[0,0,13,0,1],[1,0,14,0,1],[2,0,15,0,1]]],"sofab":["Sofá claro",[[0,-1,0,16,0],[1,-1,0,17,0],[2,-1,0,18,0],[0,0,19,0,1],[1,0,20,0,1],[2,0,21,0,1]]],"sofa4":["Sofá de 4 lugares",[[0,-1,0,10,0],[1,-1,0,22,0],[2,-1,0,23,0],[3,-1,0,12,0],[0,0,24,0,1],[1,0,25,0,1],[2,0,26,0,1],[3,0,27,0,1]]],"sofab2":["Sofá claro pequeno",[[0,-1,0,28,0],[1,-1,0,29,0],[0,0,30,0,1],[1,0,31,0,1]]],"sofab4":["Sofá claro grande",[[0,-1,0,16,0],[1,-1,0,32,0],[2,-1,0,33,0],[3,-1,0,18,0],[0,0,34,0,1],[1,0,35,0,1],[2,0,36,0,1],[3,0,37,0,1]]],"sofap2":["Sofá grafite pequeno",[[0,-1,0,38,0],[1,-1,0,39,0],[0,0,40,0,1],[1,0,41,0,1]]],"sofap3":["Sofá grafite médio",[[0,-1,0,42,0],[1,-1,0,43,0],[2,-1,0,44,0],[0,0,45,0,1],[1,0,46,0,1],[2,0,47,0,1]]],"sofap":["Sofá grafite",[[0,-1,0,42,0],[1,-1,0,48,0],[2,-1,0,49,0],[3,-1,0,44,0],[0,0,50,0,1],[1,0,51,0,1],[2,0,52,0,1],[3,0,53,0,1]]],"mesinha":["Mesa de centro",[[0,0,54,0,1],[1,0,55,0,1]]],"mesinha3":["Mesa de centro média",[[0,0,56,0,1],[1,0,57,0,1],[2,0,58,0,1]]],"mesinha4":["Mesa de centro grande",[[0,0,59,0,1],[1,0,60,0,1],[2,0,61,0,1],[3,0,62,0,1]]],"mesa":["Mesa com banquetas",[[1,-1,0,63,0],[0,0,64,0,0],[1,0,65,0,1],[2,0,66,0,0]]],"gamer":["Cadeira gamer",[[0,-1,0,67,0],[0,0,68,69,0]]],"cinza":["Cadeira cinza",[[0,-1,0,67,0],[0,0,70,71,0]]],"gamere":["Cadeira virada para a direita",[[0,-1,0,72,0],[0,0,73,0,0]]],"gamerd":["Cadeira virada para a esquerda",[[0,-1,0,74,0],[0,0,75,0,0]]],"est0":["Estação de trabalho",[[0,-1,0,78,0],[1,-1,0,81,0],[2,-1,0,84,0],[0,0,85,0,1],[1,0,86,0,1],[2,0,87,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"est1":["Estação 1",[[0,-1,0,93,0],[1,-1,0,96,0],[2,-1,0,97,0],[0,0,98,0,1],[1,0,86,0,1],[2,0,99,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"est2":["Estação 2",[[0,-1,0,102,0],[1,-1,0,105,0],[2,-1,0,108,0],[0,0,109,0,1],[1,0,86,0,1],[2,0,87,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"est3":["Estação 3",[[0,-1,0,110,0],[1,-1,0,113,0],[2,-1,0,97,0],[0,0,114,0,1],[1,0,86,0,1],[2,0,99,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"est4":["Estação 4",[[0,-1,0,117,0],[1,-1,0,120,0],[2,-1,0,123,0],[0,0,126,0,1],[1,0,86,0,1],[2,0,87,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"est5":["Estação 5",[[0,-1,0,127,0],[1,-1,0,130,0],[2,-1,0,97,0],[0,0,131,0,1],[1,0,86,0,1],[2,0,99,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"estm":["Estação de madeira",[[0,-1,0,117,0],[1,-1,0,120,0],[2,-1,0,123,0],[0,0,134,0,1],[1,0,135,0,1],[2,0,136,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"este":["Estação de edição",[[0,-1,0,141,0],[1,-1,0,146,0],[2,-1,0,151,0],[0,0,152,0,1],[1,0,86,0,1],[2,0,153,0,1],[0,1,88,0,0],[1,1,89,69,0],[2,1,90,0,0]]],"vidro":["Divisória de vidro",[[0,-1,0,154,0],[0,0,155,0,1],[0,1,156,0,1],[0,2,157,0,1]]],"divisoria1":["Divisória pequena",[[0,-1,0,158,0],[0,0,159,0,1]]],"divisoria2":["Divisória média",[[0,-1,0,158,0],[0,0,160,0,1],[0,1,161,0,1]]],"divisoria":["Divisória com plantas",[[0,-1,0,158,0],[0,0,160,0,1],[0,1,162,0,1],[0,2,163,0,1]]],"divisoria4":["Divisória grande",[[0,-1,0,158,0],[0,0,160,0,1],[0,1,162,0,1],[0,2,164,0,1],[0,3,159,0,1]]],"puff":["Puff",[[0,0,165,0,1]]],"luminaria":["Luminária",[[0,-1,0,166,0],[0,0,167,0,1]]],"estante":["Estante de livros",[[0,-1,0,168,0],[1,-1,0,169,0],[0,0,170,0,1],[1,0,171,0,1]]],"estante3":["Estante de livros grande",[[0,-1,0,168,0],[1,-1,0,172,0],[2,-1,0,173,0],[0,0,170,0,1],[1,0,174,0,1],[2,0,175,0,1]]],"quadro":["Quadro branco",[[0,-1,0,176,0],[1,-1,0,177,0],[0,0,178,0,1],[1,0,179,0,1]]],"quadro3":["Quadro branco grande",[[0,-1,0,176,0],[1,-1,0,180,0],[2,-1,0,181,0],[0,0,178,0,1],[1,0,182,0,1],[2,0,183,0,1]]],"agua":["Bebedouro",[[0,-1,0,184,0],[0,0,185,0,1]]],"pingue":["Mesa de pingue-pongue",[[1,-1,0,186,0],[2,-1,0,187,0],[0,0,190,0,1],[1,0,193,0,1],[2,0,197,0,1],[3,0,198,0,1],[0,1,199,0,1],[1,1,200,0,1],[2,1,201,0,1],[3,1,202,0,1]]],"softbox":["Luz de estúdio",[[0,-1,0,203,0],[0,0,204,0,1]]],"camera":["Câmera",[[0,-1,0,207,0],[0,0,208,0,1]]],"cinegrafista":["Cinegrafista",[[0,-1,0,211,0],[0,0,214,0,1]]],"apresentador":["Sofá com apresentador",[[0,-1,0,16,0],[1,-1,0,217,0],[2,-1,0,18,0],[0,0,19,0,1],[1,0,220,0,1],[2,0,21,0,1]]],"mala":["Mala de equipamento",[[0,0,221,0,1]]]};
const ORIGINAL = [["m0","apresentador",4,4],["m1","softbox",2,5],["m2","softbox",8,5],["m3","camera",5,7],["m4","cinegrafista",5,8],["e1","este",10,5],["m6","mala",12,8],["m7","planta",1,9],["m8","gamere",14,5],["m9","gamerd",19,5],["m10","gamere",14,6],["m11","gamerd",19,6],["m12","planta",19,9],["s1","estm",21,5],["s2","estm",24,5],["s3","estm",27,5],["m16","planta",29,9],["m17","sofap",32,4],["m18","mesinha",33,6],["m19","gamere",31,6],["m20","gamerd",36,6],["m21","planta",36,9],["m22","vidro",5,15],["m23","vidro",9,15],["m24","vidro",13,15],["c1","est0",2,15],["c2","est0",6,15],["c3","est0",10,15],["m28","vidro",5,20],["m29","vidro",9,20],["m30","vidro",13,20],["c4","est0",2,20],["c5","est0",6,20],["c6","est0",10,20],["m34","vidro",24,15],["m35","vidro",28,15],["m36","vidro",32,15],["o1","est0",25,15],["o2","est0",29,15],["o3","est0",33,15],["m40","vidro",24,20],["m41","vidro",28,20],["m42","vidro",32,20],["o4","est0",25,20],["o5","est0",29,20],["o6","est0",33,20],["m46","sofa4",17,24],["m47","mesinha",18,26],["m48","arvore",14,26],["m49","arvore",23,26],["m50","mesa",2,30],["m51","pingue",6,30],["m52","planta",1,32],["m53","gamer",29,29],["m54","gamer",31,29],["m55","gamer",33,29],["m56","gamer",35,29],["m57","gamer",29,31],["m58","gamer",31,31],["m59","gamer",33,31],["m60","gamer",35,31],["m61","planta",36,32]];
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
  // O link antigo (/_/hype/) é outra sala: leva para o escritório oficial, senão a pessoa fica separada do time
  if (WA.room.id.includes("/_/hype/")) { WA.nav.goToPage("https://play.workadventu.re/@/hypesales/hypesales/escritorio"); return; }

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
  let ultima = WA.player.state.lugar4, antes; // mudar o nome quando a planta mudar
  const voltar = ultima && Number.isFinite(ultima.x) && Number.isFinite(ultima.y) ? WA.player.teleport(ultima.x, ultima.y) : Promise.resolve();
  voltar.catch(() => {}).then(() => setInterval(async () => {
    if (saindo) return;
    const { x, y } = await WA.player.getPosition(), parado = antes && antes.x === x && antes.y === y;
    antes = { x, y };
    if (!parado || ultima && ultima.x === x && ultima.y === y) return; // só grava quando a pessoa para, para não pesar enquanto anda
    ultima = { x, y };
    WA.player.state.saveVariable("lugar4", ultima, { persist: true, scope: "room" });
  }, 700));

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

  // Salas fechadas: quem está dentro fala com a sala inteira, em qualquer lugar dela. A propriedade speakerMegaphone do mapa
  // desliga a conversa por proximidade ali (senão quem está colado se ouviria em dobro); o som e a câmera vêm deste espaço
  const INTEIRAS = ["reuniao", "socios", "cliente", "arena"], RET = {};
  WA.room.getTiledMap().then(m => { for (const l of m.layers) for (const o of l.objects || []) if (INTEIRAS.includes(o.name)) RET[o.name] = o; });
  const naInteira = p => Object.values(RET).some(r => p.x >= r.x && p.x < r.x + r.width && p.y >= r.y && p.y < r.y + r.height);
  const mundo = WA.room.id.replace(/[^\w]+/g, "-");
  let querSala, naSala, espaco, trocando = false;
  const ajustaSala = async () => {
    if (trocando) return;
    trocando = true;
    while (naSala !== querSala) {
      const alvo = querSala;
      try {
        if (espaco) { espaco.leave(); espaco = undefined; }
        naSala = undefined;
        if (alvo) { espaco = await WA.spaces.joinSpace("sala-" + alvo + "-" + mundo, "everyone", ["cameraState", "microphoneState", "screenSharingState"]); naSala = alvo; }
      } catch (e) { console.warn("Sala", alvo, e); await new Promise(r => setTimeout(r, 1500)); }
    }
    trocando = false;
  };
  for (const s of INTEIRAS) {
    WA.room.area.onEnter(s).subscribe(() => { querSala = s; ajustaSala(); });
    WA.room.area.onLeave(s).subscribe(() => { if (querSala === s) querSala = undefined; ajustaSala(); });
  }

  // "Não perturbe" e "Ocupado" cortam o som e ficam guardados de um dia para o outro: cada entrada começa disponível
  WA.player.setStatus("ONLINE");

  // Fora das salas: chegou perto, fala. O servidor só junta quem para a 2 quadros de uma pessoa sozinha ou a 1,5 quadro do CENTRO
  // de uma conversa, então o terceiro que encosta em alguém ficava de fora. Aqui quem parou perto é puxado para dentro do círculo
  const PERTO = 90, conversa = new Set();
  const encontro = WA.player.proximityMeeting;
  const contaConversa = () => WA.player.state.saveVariable("conv", [...conversa], { public: true, persist: false, scope: "room" });
  const mudaConversa = f => { f(); contaConversa(); };
  encontro.onJoin().subscribe(l => mudaConversa(() => { conversa.clear(); for (const p of l) conversa.add(p.playerId); }));
  encontro.onParticipantJoin().subscribe(p => mudaConversa(() => conversa.add(p.playerId)));
  encontro.onParticipantLeave().subscribe(p => mudaConversa(() => conversa.delete(p.playerId)));
  encontro.onLeave().subscribe(() => mudaConversa(() => conversa.clear()));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const livre = (x, y) => [[-7, 2], [7, 2], [-7, 14], [7, 14]].every(([a, b]) => { const i = Math.floor((x + a) / 32), j = Math.floor((y + b) / 32); return FIXO[j]?.[i] === "0" && !tela.colisoes.has(i + "," + j); });
  const caminho = (a, b) => { for (let k = 1; k <= 8; k++) if (!livre(a.x + (b.x - a.x) * k / 8, a.y + (b.y - a.y) * k / 8)) return false; return true; };
  // Lugar livre mais perto de mim dentro do círculo, sem ficar em cima de ninguém
  const encaixe = (p, c, raio, gente) => {
    let melhor;
    for (let r = raio; r >= 16; r -= 8) for (let g = 0; g < 360; g += 15) {
      const q = { x: Math.round(c.x + r * Math.cos(g * Math.PI / 180)), y: Math.round(c.y + r * Math.sin(g * Math.PI / 180)) }, d = dist(p, q);
      if ((!melhor || d < melhor.d) && gente.every(o => dist(o, q) >= 26) && !naInteira(q) && caminho(p, q)) melhor = { ...q, d };
    }
    return melhor;
  };
  WA.players.configureTracking({ players: true, movement: true }).then(() => {
    let onde, faltando = "", vezes = 0, passo = 1, parei = Date.now();
    const vistos = new Map(); // quando cada um parou, para só quem chegou por último se mexer
    setInterval(async () => {
      if (saindo) return;
      const p = await WA.player.getPosition(), parado = onde && onde.x === p.x && onde.y === p.y, agora = Date.now();
      if (!parado) parei = agora;
      onde = p;
      const todos = [...WA.players.list()].filter(o => o.position);
      for (const o of todos) { const v = vistos.get(o.playerId); if (!v || v.x !== o.position.x || v.y !== o.position.y) vistos.set(o.playerId, { ...o.position, t: agora }); }
      if (querSala || naInteira(p)) { faltando = ""; vezes = 0; return; }
      const fora = todos.filter(o => dist(o.position, p) < PERTO && !conversa.has(o.playerId) && !naInteira(o.position)).sort((a, b) => dist(a.position, p) - dist(b.position, p));
      const chave = fora.map(o => o.playerId).sort().join();
      if (chave !== faltando) { faltando = chave; vezes = 0; }
      if (!fora.length || !parado || conversa.size) return; // quem já está conversando fica quieto: é o outro que entra
      const o = fora[0], grupo = [o.playerId, ...(o.state.conv || [])], gente = todos.filter(t => grupo.includes(t.playerId)).map(t => t.position);
      if (agora - vistos.get(o.playerId).t < 700) return; // o outro ainda está andando
      if (gente.length === 1 && vistos.get(o.playerId).t > parei && vezes < 4) { vezes++; return; } // ele chegou depois: é ele que se encaixa
      vezes++;
      if (vezes > 14 || vezes > 6 && vezes % 4) return; // seis tentativas seguidas e depois mais espaçadas
      const c = { x: gente.reduce((s, g) => s + g.x, 0) / gente.length, y: gente.reduce((s, g) => s + g.y, 0) / gente.length };
      const limite = gente.length > 1 ? 44 : 58;
      passo = -passo;
      const q = dist(p, c) > limite ? encaixe(p, c, limite - 4, todos.map(t => t.position)) : { x: p.x + passo, y: p.y }; // já está dentro: 1 ponto faz o servidor olhar de novo
      if (!q) return;
      onde = { x: q.x, y: q.y };
      WA.player.teleport(q.x, q.y).catch(() => {});
    }, 700);
  });

  // Chamar alguém: toca no navegador da pessoa até ela atender, mesmo com o escritório em outra aba
  const meu = String(eu.n);
  let tocando;
  const paraToque = () => { if (!tocando) return; clearTimeout(tocando.t); somToque.stop(); tocando.m.remove(); tocando = undefined; };
  const somToque = som("toque.wav");
  WA.event.on("quem").subscribe(({ data: de }) => { if (de !== meu && !saindo) WA.event.broadcast("presente", { para: de, id: meu, n: WA.player.name, fora: document.hidden }); });
  WA.event.on("chamar").subscribe(({ data: c }) => {
    if (c?.para !== meu || saindo) return;
    paraToque(); tiraConvite();
    const nome = String(c.nome).slice(0, 40);
    somToque.play({ volume: 0.8, loop: true });
    tocando = { t: setTimeout(paraToque, 25000), m: WA.ui.displayActionMessage({ message: `${nome} está chamando você. Aperte ESPAÇO para ir até lá`, callback: () => {
      paraToque();
      if (Number.isFinite(c.x) && Number.isFinite(c.y)) WA.player.teleport(c.x, c.y);
      WA.event.broadcast("atendi", { para: c.de, id: meu, n: WA.player.name });
    } }) };
  });
  WA.ui.actionBar.addButton({ id: "chamar", label: "Chamar", toolTip: "Tocar no navegador de quem está na sala", callback: () => janela("chamar.html#" + meu, "Chamar alguém") });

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
