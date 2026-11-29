
const PRODUTOS = [
  {id:1, nome:"Base Velvet Skin", desc:"Base de cobertura leve a média com acabamento natural e aveludado.", preco:89.9, cat:"Maquiagem", img:"base-velvet.jpg"},
  {id:2, nome:"Blush Rosa Pétale", desc:"Blush de acabamento delicado e natural, inspirado na suavidade das pétalas de flores.", preco:79.9, cat:"Maquiagem", img:"blush-rosa.jpg"},
  {id:3, nome:"Lumière Gloss", desc:"Gloss labial com brilho sofisticado e textura confortável.", preco:109.9, cat:"Maquiagem", img:"lumiere-gloss.jpg"},
  {id:4, nome:"Máscara Fleurs d’Or", desc:"Máscara para cílios com efeito alongador e volumoso.", preco:45.9, cat:"Maquiagem",img:"máscara-flores.jpg"},
  {id:5, nome:"Crème Bloom Suprême", desc:"Hidratante corporal premium com nutrição intensa e fragrância sofisticada.", preco:129.9, cat:"Hidratantes",img:"creme-bloom.jpg"},
  {id:6, nome:"Esfoliante Corporal", desc:"Remove células mortas e impurezas, deixando a pele mais lisa e uniforme.", preco:109.9, cat:"Corpo",img:"esfoliante.jpg",top:1},
  {id:7, nome:"Sun Bloom FPS 50", desc:"Protetor solar corporal com toque leve e hidratação prolongada.", preco:69.9, cat:"Corpo", img:"sun-bloom.jpg"},
  {id:8, nome:"Creme Antidade", desc:"Creme facial que suaviza linhas finas e melhora a elasticidade da pele.", preco:89.9, cat:"Skincare",img:"creme antidade.svg", top:1},
  {id:9, nome:"Óleo Facial", desc:"Fórmula leve e iluminadora que proporciona um glow sutil e elegante.", preco:39.9, cat:"Skincare", img:"oleo facial.svg",top:1},
  {id:10, nome:"Sérum Ouro", desc:"Sérum nutritivo com ação antioxidante que ajuda a restaurar a vitalidade da pele.", preco:49.9, cat:"Skincare", img:"serum.svg",top:1}
];

const $ = s => document.querySelector(s);
const dinheiro = v => v.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});

// ----- Carrinho (fica guardado no navegador) -----
function lerCarrinho(){ try { return JSON.parse(localStorage.getItem("fb-carrinho")) || {}; } catch(e){ return {}; } }
function salvarCarrinho(c){
  try { localStorage.setItem("fb-carrinho", JSON.stringify(c)); } catch(e){}
  const n = Object.values(c).reduce((a,b) => a+b, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = n);
}
function aviso(t){
  const el = $("#aviso"); el.textContent = t; el.classList.add("show");
  clearTimeout(aviso.t); aviso.t = setTimeout(() => el.classList.remove("show"), 2200);
}

// ----- Cabeçalho e rodapé iguais em todas as páginas -----
const pagina = location.pathname.split("/").pop() || "index.html";
const link = (h, t) => `<a class="nav-link ${pagina===h ? "atual" : ""}" href="${h}">${t}</a>`;
const topo = $("#topo");
if (topo) topo.innerHTML = `<div class="top-bar">FRETE GRÁTIS em compras acima de R$149</div>
<header class="header"><div class="header-container">
<a class="logo" href="index.html"><img src="assets/Fifth.png" alt="Fifth Bloom" onerror="this.replaceWith('Fifth Bloom')"></a>
<nav class="main-nav" id="main-nav">${link("index.html","Início")}${link("produtos.html","Produtos")}${link("lancamentos.html","Lançamentos")}<a class="nav-link" href="index.html#promocoes">Promoções</a>${link("sobre.html","Sobre nós")}
<div class="header-actions"><a href="produtos.html#busca">⌕ Pesquisar</a><a href="carrinho.html">♧ <span class="cart-count">0</span></a>
<a data-auth-link href="login.html">Entrar</a><span data-user-name></span><button class="text-button" data-logout hidden>Sair</button></div>
<button class="hamburguer" id="btn-menu" aria-label="Abrir menu">☰</button></div></header>`;
const rodape = $("#rodape");
if (rodape) rodape.innerHTML = `<footer class="footer"><div class="footer-container">
<div><h3>Newsletter</h3><p>Receba novidades e promoções exclusivas</p><form id="newsletter"><input type="email" placeholder="Seu e-mail" aria-label="Seu e-mail" required><button class="btn">→</button></form></div>
<div><h3>Siga a Fifth Bloom</h3><p>Instagram, TikTok, YouTube e Pinterest</p></div>
<div><h3>Formas de pagamento</h3><p>Visa, Mastercard, Pix, Amex e Apple Pay</p></div></div>
<div class="footer-bottom">© <span id="ano"></span> Fifth Bloom. Todos os direitos reservados.</div></footer>`;
document.body.insertAdjacentHTML("beforeend", '<div id="aviso"></div>');
const ano = $("#ano"); if (ano) ano.textContent = new Date().getFullYear();
salvarCarrinho(lerCarrinho());

// Menu do celular
const bm = $("#btn-menu"), nav = $("#main-nav");
if (bm) bm.addEventListener("click", () => nav.classList.toggle("ativo"));

// ----- Cartão de produto -----
const card = p => `<article class="produto"><a href="produto.html?id=${p.id}"><div class="foto">${p.img ? `<img src="assets/${p.img}" alt="${p.nome}">` : "🌸"}</div>
<h3>${p.nome}</h3></a><p>${p.desc}</p><span class="preco">${dinheiro(p.preco)}</span><span class="estrelas">★★★★★ (120)</span>
<button class="btn" data-add="${p.id}">Adicionar ao carrinho »</button></article>`;
// Página inicial: mais amados
const ma = $("#mais-amados");
if (ma) ma.innerHTML = PRODUTOS.filter(p => p.top).slice(0,4).map(card).join("");

// ----- Página de produtos: busca e filtros -----
const lista = $("#lista-produtos");
if (lista){
  let cat = "", faixas = [], busca = "";
  const FAIXAS = [[0,50],[50,100],[100,1e9]];
  const desenhar = () => {
    const r = PRODUTOS.filter(p =>
      (!cat || (cat === "top" ? p.top : p.cat === cat)) &&
      (!faixas.length || faixas.some(i => p.preco >= FAIXAS[i][0] && p.preco < FAIXAS[i][1])) &&
      p.nome.toLowerCase().includes(busca));
    lista.innerHTML = r.map(card).join("");
    $("#vazio").textContent = r.length ? "" : "Nenhum produto encontrado.";
    document.querySelectorAll(".cat").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
  };
  document.addEventListener("click", e => {
    const b = e.target.closest(".cat");
    if (b){ cat = cat === b.dataset.cat ? "" : b.dataset.cat; desenhar(); }
    if (e.target.id === "limpar"){
      cat = ""; faixas = []; busca = ""; $("#busca").value = "";
      document.querySelectorAll("[data-faixa]").forEach(c => c.checked = false); desenhar();
    }
  });
  document.addEventListener("change", e => {
    if (e.target.dataset.faixa !== undefined){
      faixas = [...document.querySelectorAll("[data-faixa]:checked")].map(c => +c.dataset.faixa); desenhar();
    }
  });
  $("#busca").addEventListener("input", e => { busca = e.target.value.trim().toLowerCase(); desenhar(); });
  if (location.hash === "#busca") $("#busca").focus();
  desenhar();
}

// ----- Página do carrinho -----
function desenharCarrinho(){
  const alvo = $("#carrinho-conteudo"); if (!alvo) return;
  const c = lerCarrinho(), ids = Object.keys(c);
  if (!ids.length){
    alvo.innerHTML = `<p style="margin-bottom:14px">Seu carrinho está vazio.</p><a class="btn" href="produtos.html">Continuar comprando</a>`;
    return;
  }
  let sub = 0;
  const itens = ids.map(id => {
    const p = PRODUTOS.find(x => x.id == id), t = p.preco * c[id]; sub += t;
    return `<div class="item"><div class="foto">${p.img ? `<img src="assets/${p.img}" alt="${p.nome}">` : "🌸"}</div><div><b>${p.nome}</b><br>
    <span class="qtd"><button data-dec="${id}">−</button> ${c[id]} <button data-inc="${id}">+</button></span>
    <button class="remover" data-rem="${id}">Remover</button></div><b>${dinheiro(t)}</b></div>`;
  }).join("");
  const frete = sub >= 149 ? 0 : 19.9;
  alvo.innerHTML = `<div class="carrinho"><div>${itens}<p style="margin-top:12px"><a class="remover" href="produtos.html">« Continuar comprando</a></p></div>
  <aside class="resumo"><h3>Resumo do pedido</h3><div><span>Subtotal</span><span>${dinheiro(sub)}</span></div>
  <div><span>Frete</span><span>${frete ? dinheiro(frete) : "Grátis"}</span></div>
  <div><b>Total</b><b>${dinheiro(sub + frete)}</b></div><button class="btn" id="finalizar">Finalizar compra</button></aside></div>`;
}
desenharCarrinho();

// ----- Cliques gerais (adicionar, quantidade, abas do login) -----
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset, c = lerCarrinho();
  if (d.add){ c[d.add] = (c[d.add] || 0) + 1; salvarCarrinho(c); aviso("Adicionado ao carrinho!"); }
  else if (d.inc || d.dec || d.rem){
    const id = d.inc || d.dec || d.rem;
    if (d.inc) c[id]++;
    if (d.dec) c[id]--;
    if (d.rem || c[id] <= 0) delete c[id];
    salvarCarrinho(c); desenharCarrinho();
  }
  else if (b.id === "finalizar"){ salvarCarrinho({}); aviso("Pedido recebido! Obrigada pela compra."); desenharCarrinho(); }
  else if (d.showForm){
    document.querySelectorAll(".tab-button").forEach(t => t.classList.toggle("active", t.dataset.showForm === d.showForm));
  }
});
document.addEventListener("submit", e => {
  if (e.target.id === "newsletter"){ e.preventDefault(); e.target.reset(); aviso("Obrigada por se cadastrar!"); }
});

// ----- Lançamentos: mostra os 4 últimos produtos da lista -----
const novos = $("#novos");
if (novos) novos.innerHTML = PRODUTOS.slice(-4).map(card).join("");

// ----- Página de um produto (lê o id que vem no endereço: produto.html?id=3) -----
const det = $("#detalhe");
if (det){
  const p = PRODUTOS.find(x => x.id == new URLSearchParams(location.search).get("id"));
  if (!p){
    det.innerHTML = `<p style="margin-bottom:14px">Produto não encontrado.</p><a class="btn" href="produtos.html">Ver produtos</a>`;
  } else {
    document.title = p.nome + " | Fifth Bloom";
    det.innerHTML = `<p class="migalha">Início › Produtos › ${p.cat} › ${p.nome}</p>
    <div class="detalhe"><div class="foto grande">${p.img ? `<img src="assets/${p.img}" alt="${p.nome}">` : "🌸"}</div>
    <div><h2 style="text-align:left">${p.nome}</h2><span class="estrelas">★★★★★ (120 avaliações)</span>
    <p class="preco" style="font-size:22px;margin:8px 0 2px">${dinheiro(p.preco)}</p>
    <p>ou 3x de ${dinheiro(p.preco / 3)} sem juros</p><hr>
    <p>${p.desc}</p>
    <ul class="lista"><li>Ilumina e revitaliza</li><li>Ação antioxidante</li><li>Ajuda na firmeza e elasticidade</li><li>Para todos os tipos de pele</li></ul>
    <div class="comprar"><span class="qtd"><button id="menos">−</button> <span id="q">1</span> <button id="mais">+</button></span>
    <button class="btn" id="add-det">Adicionar ao carrinho »</button></div>
    <button class="btn-limpar" id="fav">Adicionar aos favoritos »</button></div></div>
    <div class="selos"><span>Frete grátis acima de R$149</span><span>Enviamos para todo o Brasil</span><span>Compra segura e protegida</span></div>`;
    let qtd = 1;
    $("#menos").addEventListener("click", () => { if (qtd > 1) $("#q").textContent = --qtd; });
    $("#mais").addEventListener("click", () => { $("#q").textContent = ++qtd; });
    $("#add-det").addEventListener("click", () => {
      const c = lerCarrinho(); c[p.id] = (c[p.id] || 0) + qtd; salvarCarrinho(c); aviso("Adicionado ao carrinho!");
    });
    $("#fav").addEventListener("click", () => aviso("Adicionado aos favoritos!"));
  }
}
