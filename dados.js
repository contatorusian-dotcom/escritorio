// Dados divididos com todo o escritório. O ranking recomeça a cada mês.
const dia = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const lista = nome => Array.isArray(WA.state[nome]) ? WA.state[nome] : [];
const negocios = () => lista("negocios"); // cada venda: quem fechou, plataforma, cliente, loja, valor
const doMes = () => negocios().filter(v => dia(new Date(v.d)).slice(0, 7) === dia().slice(0, 7));
const ordem = () => { const p = new Map(); for (const v of doMes()) p.set(v.n, (p.get(v.n) || 0) + 1); return [...p].sort((a, b) => b[1] - a[1]); };
const somaClientes = n => WA.state.saveVariable("clientes", Math.max(0, (Number(WA.state.clientes) || 0) + n)); // cada venda é um cliente novo
async function registrar(v) { await WA.state.saveVariable("negocios", [v, ...negocios()].slice(0, 500)); await somaClientes(1); }
async function apagar(d) { if (!negocios().some(v => v.d === d)) return; await WA.state.saveVariable("negocios", negocios().filter(v => v.d !== d)); await somaClientes(-1); }
const dinheiro = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
// Aceita 1800, 1.800, 1800,50, 1.800,50 e R$ 1.800,00
const valor = t => { t = t.replace(/[^\d.,]/g, ""); t = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "") : t; const n = Number(t); return t && n > 0 ? Math.round(n * 100) / 100 : NaN; };
const el = (t, txt) => { const e = document.createElement(t); if (txt !== undefined) e.textContent = txt; return e; };
const SALAS = [["Recepção",19,31.5],["Sala dos sócios",25.5,9.5],["Sala de reunião",17,8.5],["Sala do cliente",33.5,8.5],["Estúdio",8.5,8.5],["Comercial",7.5,18.8],["Operação",30.5,18.8],["Café do Pico",4.5,28.7],["Arena",27.5,28.7]];
