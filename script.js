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
