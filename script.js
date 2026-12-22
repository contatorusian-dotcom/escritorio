/* Escritório Hype Sales: objetos que funcionam dentro do WorkAdventure */
const som = f => WA.sound.loadSound(f);
let avisoAberto; // convite da Arena; some ao chegar em outro objeto, para o ESPAÇO valer para ele
const tiraConvite = () => { avisoAberto?.remove(); avisoAberto = undefined; };
const MESAS = [["s1",2,5],["s2",5,5],["s3",8,5],["e1",43,6],["e2",45,6],["c1",2,15],["c2",4,15],["c3",6,15],["c4",10,15],["c5",12,15],["c6",14,15],["c7",2,19],["c8",4,19],["c9",6,19],["c10",10,19],["c11",12,19],["c12",14,19],["o1",31,15],["o2",33,15],["o3",35,15],["o4",40,15],["o5",42,15],["o6",44,15],["o7",31,19],["o8",33,19],["o9",35,19],["o10",40,19],["o11",42,19],["o12",44,19]];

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
let aberta = false;
const fecha = () => { if (aberta) { aberta = false; WA.ui.modal.closeModal(); } };
const janela = async (src, title, position = "right") => {
  if (aberta) { fecha(); await new Promise(r => setTimeout(r, 300)); } // troca uma janela pela outra
  aberta = true;
  WA.ui.modal.openModal({ src: new URL(src, WA.room.mapURL).href, title, allowApi: true, position, allow: "autoplay" }, () => { aberta = false; });
};

async function festa(texto) {
  const pagina = await WA.ui.website.open({
    url: "festa.html#" + encodeURIComponent(texto), visible: true, allowApi: false,
    position: { vertical: "top", horizontal: "middle" }, size: { width: "min(720px, 92vw)", height: "190px" }, margin: { top: "80px" }
  });
  setTimeout(() => pagina.close(), 6500);
}

WA.onInit().then(() => {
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
    setTimeout(() => WA.player.removeOutlineColor(), 60000);
  });

  // Ilhas da operação: abrem o painel do vendedor em outra aba
  for (const [area, nome, url] of [
    ["mercadolivre", "Mercado Livre", "https://www.mercadolivre.com.br/vendas"],
    ["shopee", "Shopee", "https://seller.shopee.com.br"],
    ["amazon", "Amazon", "https://sellercentral.amazon.com.br"],
    ["tiktok", "TikTok Shop", "https://seller-br.tiktok.com"]
  ]) acao(area, `Aperte ESPAÇO para abrir o painel: ${nome}`, () => WA.nav.openTab(url));

  // Mesas: cada pessoa põe nome, função, cor, item e recado
  for (const [id] of MESAS) {
    let msg;
    WA.room.area.onEnter("mesa-" + id).subscribe(() => {
      const m = (WA.state.mesas || {})[id];
      tiraConvite();
      msg?.remove();
      msg = WA.ui.displayActionMessage({
        message: m ? `Mesa de ${m.n}${m.g ? ", " + m.g : ""}${m.r ? ": " + m.r : ""}. ESPAÇO para abrir` : "Mesa livre. Aperte ESPAÇO para colocar seu nome",
        callback: () => janela("mesa.html#" + id, "Mesa")
      });
    });
    WA.room.area.onLeave("mesa-" + id).subscribe(({ reason }) => { msg?.remove(); msg = undefined; if (reason !== "initial") fecha(); });
  }
  // As placas de cada fileira só são carregadas quando alguém ocupa uma mesa dela
  const fileiras = {}, criadas = new Set();
  for (const [id, x, y] of MESAS) (fileiras[id[0] + y + (x > 38 || (x > 8 && x < 20 && id[0] === "c") ? "b" : "a")] ||= []).push([id, x, y]);
  const placas = () => {
    const t = WA.state.mesas || {};
    for (const [k, l] of Object.entries(fileiras)) if (!criadas.has(k) && l.some(([id]) => t[id])) {
      criadas.add(k);
      const [, x, y] = l[0], fim = l.at(-1)[1] + 2;
      WA.room.website.create({ name: "placas-" + k, url: "placas.html#" + l.map(m => m[0]).join(), position: { x: x * 32, y: (y + 1) * 32 + 28, width: (fim - x) * 32, height: 14 }, visible: true, allowApi: true, origin: "map", scale: 1 });
    }
  };
  placas();
  WA.state.onVariableChange("mesas").subscribe(placas);
  WA.ui.actionBar.addButton({ id: "mesa", label: "Minha mesa", toolTip: "Ir para a sua mesa", callback: () => {
    const m = MESAS.find(m => m[0] === WA.player.state.mesa);
    if (m) WA.player.teleport((m[1] + 1) * 32, (m[2] + 1.6) * 32);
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
      callback: () => WA.player.teleport(41.5 * 32, 28.5 * 32)
    });
    setTimeout(() => { if (avisoAberto === m) tiraConvite(); }, 25000);
  });

  WA.ui.actionBar.addButton({ id: "ir", label: "Ir para", toolTip: "Mudar de sala na hora", bgColor: "#C6F432", textColor: "#101114", callback: () => janela("ir.html", "Ir para") });

  WA.room.area.onEnter("recepcao").subscribe(() => {
    if (WA.player.state.visitou) return;
    WA.player.state.saveVariable("visitou", true, { persist: true, scope: "room" });
    festa("Boas-vindas, " + WA.player.name);
  });
}).catch(e => console.error("Escritório Hype:", e));
