// Dados divididos com todo o escritório. O ranking recomeça a cada mês.
const mes = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
const vendas = () => { const v = WA.state.vendas; return v && v.mes === mes() && v.p ? v : { mes: mes(), p: {} }; };
const ordem = () => Object.entries(vendas().p).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
async function somar(nome, n) {
  const v = vendas(), p = { ...v.p }; p[nome] = Math.max(0, (p[nome] || 0) + n); if (!p[nome]) delete p[nome];
  await WA.state.saveVariable("vendas", { mes: v.mes, p });
  await WA.state.saveVariable("clientes", Math.max(0, (Number(WA.state.clientes) || 0) + n)); // cada venda é um cliente novo
}
const el = (t, txt) => { const e = document.createElement(t); if (txt !== undefined) e.textContent = txt; return e; };
