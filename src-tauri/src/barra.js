/* Barra de abas do Gerenciador — desenho enviado pelo Wigson.
   60px de altura, aba ativa em pílula cinza suave, botão "+" circular,
   logo WG laranja (#ff6d01), claro/escuro pelo sistema.
   Injetada pelo Tauri em todas as páginas do site ao vivo. */
(() => {
if (location.hostname !== 'gerenciador-wg.web.app') return;

/* Cada aba e o endereço dela. Início, Extrato e Projetos vivem no
   index.html (por hash); Notas, Tarefas, Recibos e Orçamentos são
   páginas próprias do site. Ícones da pasta icones/ do próprio site. */
const P = {
  inicio:     { nome: 'Início',     icone: 'casa.svg',            url: '/index.html#inicio' },
  extrato:    { nome: 'Extrato',    icone: 'ui-extrato.svg',      url: '/index.html#financas' },
  projetos:   { nome: 'Projetos',   icone: 'trabalho.svg',        url: '/index.html#projetos' },
  notas:      { nome: 'Notas',      icone: 'bloco-de-notas.svg',  url: '/notas.html' },
  tarefas:    { nome: 'Tarefas',    icone: 'tarefa-concluida.svg', url: '/tarefas.html' },
  recibos:    { nome: 'Recibos',    icone: 'nota-fiscal.svg',     url: '/recibos.html' },
  orcamentos: { nome: 'Orçamentos', icone: 'cifrao-quadro.svg',   url: '/orcamentos.html' }
};
/* Ordem em que o "+" abre as abas que ainda estão fechadas. */
const ORDEM_ADD = ['notas', 'tarefas', 'recibos', 'orcamentos'];

addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('wgb')) return;

  let abas;
  try { abas = JSON.parse(localStorage.getItem('exe_abas')); } catch (e) {}
  abas = (Array.isArray(abas) ? abas : []).filter(a => P[a]);
  if (!abas.length) abas = ['inicio', 'extrato', 'projetos'];

  const st = document.createElement('style');
  st.textContent = `
:root{--wbg:#fff;--wsoft:#f0f0ee;--wink:#1c1c1c;--wmut:#6f6f6b}
@media (prefers-color-scheme:dark){:root{--wbg:#000;--wsoft:#1d1d1d;--wink:#fff;--wmut:#9a9a96}}
#wgb{position:fixed;top:0;left:0;right:0;height:60px;box-sizing:border-box;z-index:50;display:flex;align-items:center;gap:6px;padding:0 8px 0 16px;background:var(--wbg);color:var(--wink);font:500 14px "Plus Jakarta Sans",Segoe UI,sans-serif;user-select:none}
#wgb button{all:unset;cursor:pointer;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:8px;height:40px;border-radius:12px;color:inherit}
#wgb button:hover{background:var(--wsoft)}
#wgb .logo{width:36px;height:36px;flex:none;border-radius:9px;background:#ff6d01;color:#141414;display:grid;place-items:center;font-weight:800;font-size:13px;margin-right:14px}
#wgb .t{display:flex;align-items:center;height:40px;min-width:0;border-radius:12px;color:var(--wmut)}
#wgb .t.on{background:var(--wsoft);color:var(--wink);font-weight:700;min-width:150px}
#wgb .g{padding:0 14px;height:100%;white-space:nowrap}
#wgb .x{width:30px;display:none;color:var(--wmut);font-size:18px}
#wgb .t.on .x{display:flex}
#wgb .k{width:18px;height:18px;flex:none;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
#wgb .m{width:36px;height:36px;flex:none;border-radius:50%;background:var(--wsoft);font-size:20px}
#wgb .d{flex:1;align-self:stretch}
#wgb .w{width:44px;height:36px;flex:none;border-radius:8px}
#wgb .w.fechar:hover{background:#c42b1c;color:#fff}
body{padding-top:60px!important}.selbar,.kbs{top:60px!important}`;
  document.head.appendChild(st);

  const b = document.createElement('div');
  b.id = 'wgb';
  document.body.appendChild(b);

  /* Aba atual: pela página (notas, tarefas...) ou pelo hash do index. */
  const atual = () => {
    const pag = location.pathname.split('/').pop();
    if (pag === 'notas.html') return 'notas';
    if (pag === 'tarefas.html') return 'tarefas';
    if (pag === 'recibos.html') return 'recibos';
    if (pag === 'orcamentos.html') return 'orcamentos';
    const h = location.hash.slice(1);
    if (h === 'financas') return 'extrato';
    if (h === 'projetos') return 'projetos';
    return 'inicio';
  };
  const ir = id => { if (atual() !== id) location.href = P[id].url; };

  function desenha() {
    const c = atual();
    b.innerHTML =
      '<div class="logo" data-tauri-drag-region>WG</div>' +
      abas.map(a =>
        '<div class="t' + (a === c ? ' on' : '') + '">' +
        '<button class="g" data-ir="' + a + '"><i class="k" style="--m:url(/icones/' + P[a].icone + ')"></i>' + P[a].nome + '</button>' +
        '<button class="x" data-x="' + a + '" title="Fechar aba">×</button></div>'
      ).join('') +
      (abas.length < Object.keys(P).length ? '<button class="m" data-add title="Nova aba">+</button>' : '') +
      '<div class="d" data-tauri-drag-region></div>' +
      '<button class="w" data-w="minimize" title="Minimizar">—</button>' +
      '<button class="w" data-w="toggleMaximize" title="Maximizar">□</button>' +
      '<button class="w fechar" data-w="close" title="Fechar">✕</button>';
  }

  const salva = () => localStorage.setItem('exe_abas', JSON.stringify(abas));

  b.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.w) window.__TAURI__?.window.getCurrentWindow()[d.w]();
    else if (d.ir) ir(d.ir);
    else if (d.x && abas.length > 1) {
      const eraAtual = d.x === atual();
      abas.splice(abas.indexOf(d.x), 1);
      salva();
      if (eraAtual) ir(abas[0]); else desenha();
    }
    else if ('add' in d) {
      const n = ORDEM_ADD.find(k => !abas.includes(k));
      if (n) { abas.push(n); salva(); ir(n); desenha(); }
    }
  });

  addEventListener('hashchange', desenha);
  desenha();
});
})();
