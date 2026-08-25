/* =========================================================
   CONFIGURAÇÃO DA LOJA
   Troque o número abaixo pelo WhatsApp real da Flor do Canto
   Formato: código do país + DDD + número, só dígitos.
   Ex.: 55 27 99999-9999  ->  "5527999999999"
========================================================= */
const WHATSAPP_NUMERO = "5527999999999"; // <-- SUBSTITUA pelo número real da floricultura
const NOME_LOJA = "Flor do Canto";

/* =========================================================
   ÍCONES (SVG monoline, reaproveitados no catálogo e carrinho)
========================================================= */
const icones = {
  rosa: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 58V30" stroke="#4B5D45" stroke-width="2" stroke-linecap="round"/><path d="M32 40c-9-2-14-11-11-20 10 1 16 9 15 19" stroke="#4B5D45" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="20" r="15" fill="#B85C6B"/><circle cx="32" cy="20" r="6" fill="#8C3E4D"/></svg>`,
  girassol: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 58V28" stroke="#4B5D45" stroke-width="2" stroke-linecap="round"/><g fill="#D9A441"><ellipse cx="32" cy="8" rx="4" ry="9"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(45 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(90 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(135 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(180 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(225 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(270 32 20)"/><ellipse cx="32" cy="8" rx="4" ry="9" transform="rotate(315 32 20)"/></g><circle cx="32" cy="20" r="8" fill="#6B4A2A"/></svg>`,
  tulipa: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 58V26" stroke="#4B5D45" stroke-width="2" stroke-linecap="round"/><path d="M32 34c-8 0-11-9-6-18 3 3 6 4 6 9 0-5 3-6 6-9 5 9 2 18-6 18z" fill="#C25A72"/></svg>`,
  orquidea: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 58V32" stroke="#4B5D45" stroke-width="2" stroke-linecap="round"/><g fill="#E7BFC4"><ellipse cx="32" cy="18" rx="7" ry="14"/><ellipse cx="18" cy="24" rx="7" ry="12" transform="rotate(-40 18 24)"/><ellipse cx="46" cy="24" rx="7" ry="12" transform="rotate(40 46 24)"/></g><circle cx="32" cy="22" r="5" fill="#C9A15A"/></svg>`,
  suculenta: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 58c-3-8-3-18 4-24" stroke="#4B5D45" stroke-width="1.6" fill="none"/><ellipse cx="32" cy="30" rx="18" ry="14" fill="#7C8F6C"/><ellipse cx="32" cy="30" rx="9" ry="7" fill="#9FB08E"/><rect x="16" y="50" width="32" height="10" rx="3" fill="#B98A55"/></svg>`,
  cesta: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 30h36l-4 26H18l-4-26z" fill="#C9A15A"/><path d="M14 30h36" stroke="#8C6A34" stroke-width="1.4"/><path d="M22 30c0-10 4-16 10-16s10 6 10 16" stroke="#8C6A34" stroke-width="1.6" fill="none"/><circle cx="24" cy="20" r="7" fill="#D8A7B1"/><circle cx="34" cy="14" r="7" fill="#E7BFC4"/><circle cx="42" cy="22" r="6" fill="#9FB08E"/></svg>`,
  coroa: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="22" stroke="#4B5D45" stroke-width="3" fill="none"/><circle cx="32" cy="10" r="6" fill="#D8A7B1"/><circle cx="10" cy="32" r="6" fill="#E7BFC4"/><circle cx="54" cy="32" r="6" fill="#9FB08E"/><circle cx="32" cy="54" r="6" fill="#C9A15A"/></svg>`,
  presente: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="26" width="36" height="28" rx="3" fill="#D8A7B1"/><rect x="14" y="18" width="36" height="10" rx="2" fill="#C9A15A"/><rect x="29" y="18" width="6" height="36" fill="#8C3E4D"/><path d="M22 18c0-6 5-10 10-6 5-4 10 0 10 6" stroke="#8C3E4D" stroke-width="2" fill="none"/></svg>`
};

/* =========================================================
   BASE DE PRODUTOS
========================================================= */
const produtos = [
  { id:"bq-classico", categoria:"buques", nome:"Buquê Rosas do Canto", desc:"12 rosas nacionais, folhagem verde e papel kraft.", preco:129.9, icone:"rosa", cor:"#F4DDE0", tag:"clássico" },
  { id:"bq-girassol", categoria:"buques", nome:"Buquê de Girassóis", desc:"Girassóis frescos com toque de campo, ideal pra alegrar o dia.", preco:99.9, icone:"girassol", cor:"#FBE9C7", tag:"alegria" },
  { id:"bq-campestre", categoria:"buques", nome:"Buquê Campestre", desc:"Mix de flores do campo em tons pastel, cara de jardim.", preco:114.9, icone:"tulipa", cor:"#F4E3D8", tag:"delicado" },
  { id:"bq-tropical", categoria:"buques", nome:"Buquê Tropical", desc:"Aves-do-paraíso e folhagens exóticas para um mimo diferente.", preco:149.9, icone:"orquidea", cor:"#E4EFDD", tag:"exótico" },

  { id:"ar-mesa-rosas", categoria:"arranjos", nome:"Arranjo de Mesa Rosas", desc:"Vaso baixo com rosas e folhagens, ótimo para mesa de jantar.", preco:139.9, icone:"rosa", cor:"#F4DDE0", tag:"para casa" },
  { id:"ar-orquideas", categoria:"arranjos", nome:"Arranjo de Orquídeas", desc:"Orquídeas naturais em vaso de cerâmica, elegância que dura.", preco:189.9, icone:"orquidea", cor:"#F1E6E7", tag:"elegante" },
  { id:"ar-colorido", categoria:"arranjos", nome:"Arranjo Colorido Alegria", desc:"Mix vibrante de flores da estação, perfeito para comemorar.", preco:119.9, icone:"girassol", cor:"#FBE9C7", tag:"festivo" },

  { id:"ce-cafe", categoria:"cestas", nome:"Cesta Café da Manhã Floral", desc:"Cesta com flores, pães e itens de café para surpreender.", preco:169.9, icone:"cesta", cor:"#F3E2C4", tag:"surpresa" },
  { id:"ce-choco", categoria:"cestas", nome:"Cesta Flores & Chocolate", desc:"Arranjo de flores acompanhado de chocolates selecionados.", preco:154.9, icone:"presente", cor:"#EBD9DC", tag:"presente" },
  { id:"ce-cha", categoria:"cestas", nome:"Cesta Chá da Tarde", desc:"Flores, chá especial e biscoitos numa cesta de vime.", preco:179.9, icone:"cesta", cor:"#E9E2CB", tag:"aconchego" },

  { id:"pl-suculenta", categoria:"plantas", nome:"Trio de Suculentas", desc:"Três suculentas em vasinhos de cerâmica, fáceis de cuidar.", preco:69.9, icone:"suculenta", cor:"#E1EAD8", tag:"fácil cuidar" },
  { id:"pl-orquidea-vaso", categoria:"plantas", nome:"Orquídea em Vaso", desc:"Orquídea Phalaenopsis em vaso decorativo.", preco:99.9, icone:"orquidea", cor:"#F1E6E7", tag:"duradoura" },
  { id:"pl-jiboia", categoria:"plantas", nome:"Jiboia em Vaso", desc:"Planta pendente, ótima para apartamentos e escritórios.", preco:59.9, icone:"suculenta", cor:"#DCE6D2", tag:"pet friendly" },

  { id:"co-tradicional", categoria:"coroas", nome:"Coroa de Condolências Tradicional", desc:"Coroa de flores naturais para homenagens e despedidas.", preco:299.9, icone:"coroa", cor:"#E4E7DE", tag:"homenagem" },
  { id:"co-especial", categoria:"coroas", nome:"Coroa de Condolências Especial", desc:"Versão maior, com flores nobres e faixa personalizada.", preco:399.9, icone:"coroa", cor:"#E4E7DE", tag:"personalizada" },

  { id:"dt-maes", categoria:"datas", nome:"Buquê Dia das Mães", desc:"Composição especial em tons rosa e branco para homenagear.", preco:159.9, icone:"rosa", cor:"#F4DDE0", tag:"edição especial" },
  { id:"dt-namorados", categoria:"datas", nome:"Buquê Dia dos Namorados", desc:"Rosas vermelhas e folhagens nobres para declarar o amor.", preco:169.9, icone:"tulipa", cor:"#F1D6DA", tag:"edição especial" }
];

const categoriasLabel = {
  buques:"Buquês", arranjos:"Arranjos", cestas:"Cestas",
  plantas:"Plantas", coroas:"Condolências", datas:"Datas especiais"
};

/* =========================================================
   ESTADO DO CARRINHO
========================================================= */
let carrinho = {}; // { id: quantidade }
let filtroAtual = "todos";

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });

/* =========================================================
   RENDERIZAÇÃO DO CATÁLOGO
========================================================= */
const grid = document.getElementById("catalogGrid");

function renderCatalogo(){
  const lista = filtroAtual === "todos"
    ? produtos
    : produtos.filter(p => p.categoria === filtroAtual);

  grid.innerHTML = lista.map(produto => `
    <article class="product-card" data-id="${produto.id}">
      <div class="product-media" style="--card-bg:${produto.cor}">
        <span class="product-tagline">${categoriasLabel[produto.categoria]}</span>
        ${icones[produto.icone]}
      </div>
      <div class="product-body">
        <h3>${produto.nome}</h3>
        <p class="product-desc">${produto.desc}</p>
        <div class="product-foot">
          <span class="product-price">${formatarPreco(produto.preco)}</span>
          <button class="add-btn" data-id="${produto.id}">+ Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");

  ativarObservadorDeEntrada();
}

/* Animação suave de entrada dos cards */
function ativarObservadorDeEntrada(){
  const cards = document.querySelectorAll(".product-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.12 });
  cards.forEach(card => observer.observe(card));
}

/* =========================================================
   FILTROS
========================================================= */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  filtroAtual = btn.dataset.filter;
  renderCatalogo();
});

/* =========================================================
   CARRINHO — lógica
========================================================= */
function adicionarAoCarrinho(id){
  carrinho[id] = (carrinho[id] || 0) + 1;
  atualizarCarrinho();
}

function alterarQuantidade(id, delta){
  if (!carrinho[id]) return;
  carrinho[id] += delta;
  if (carrinho[id] <= 0) delete carrinho[id];
  atualizarCarrinho();
}

function removerItem(id){
  delete carrinho[id];
  atualizarCarrinho();
}

function totalItensCarrinho(){
  return Object.values(carrinho).reduce((soma, qtd) => soma + qtd, 0);
}

function totalValorCarrinho(){
  return Object.entries(carrinho).reduce((soma, [id, qtd]) => {
    const produto = produtos.find(p => p.id === id);
    return soma + (produto ? produto.preco * qtd : 0);
  }, 0);
}

const cartItemsEl = document.getElementById("cartItems");
const cartBadge = document.getElementById("cartBadge");
const cartTotalEl = document.getElementById("cartTotal");

function atualizarCarrinho(){
  const ids = Object.keys(carrinho);
  cartBadge.textContent = totalItensCarrinho();
  cartTotalEl.textContent = formatarPreco(totalValorCarrinho());

  if (ids.length === 0){
    cartItemsEl.innerHTML = `<p class="cart-empty" id="cartEmptyMsg">Seu carrinho de flores está vazio.<br>Que tal começar por um buquê?</p>`;
    return;
  }

  cartItemsEl.innerHTML = ids.map(id => {
    const produto = produtos.find(p => p.id === id);
    const qtd = carrinho[id];
    return `
      <div class="cart-line" data-id="${id}">
        <div class="cart-line-media" style="--card-bg:${produto.cor}">${icones[produto.icone]}</div>
        <div class="cart-line-info">
          <h4>${produto.nome}</h4>
          <span class="cart-line-price">${formatarPreco(produto.preco)} cada</span>
          <div class="qty-control">
            <button class="qty-minus" aria-label="Diminuir quantidade">−</button>
            <span>${qtd}</span>
            <button class="qty-plus" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
        <button class="cart-line-remove">remover</button>
      </div>
    `;
  }).join("");
}

cartItemsEl.addEventListener("click", (e) => {
  const linha = e.target.closest(".cart-line");
  if (!linha) return;
  const id = linha.dataset.id;

  if (e.target.classList.contains("qty-plus")) alterarQuantidade(id, 1);
  if (e.target.classList.contains("qty-minus")) alterarQuantidade(id, -1);
  if (e.target.classList.contains("cart-line-remove")) removerItem(id);
});

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  adicionarAoCarrinho(btn.dataset.id);
  btn.textContent = "Adicionado ✓";
  btn.classList.add("is-added");
  setTimeout(() => {
    btn.textContent = "+ Adicionar";
    btn.classList.remove("is-added");
  }, 1200);
  abrirCarrinho();
});

/* =========================================================
   ABRIR / FECHAR DRAWER DO CARRINHO
========================================================= */
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function abrirCarrinho(){
  cartDrawer.classList.add("is-open");
  cartOverlay.classList.add("is-open");
}
function fecharCarrinho(){
  cartDrawer.classList.remove("is-open");
  cartOverlay.classList.remove("is-open");
}

document.getElementById("cartOpenBtn").addEventListener("click", abrirCarrinho);
document.getElementById("cartCloseBtn").addEventListener("click", fecharCarrinho);
cartOverlay.addEventListener("click", fecharCarrinho);

/* =========================================================
   MENU MOBILE
========================================================= */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const aberto = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", aberto);
});
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}));

/* =========================================================
   MONTAGEM DA MENSAGEM E ENVIO PARA O WHATSAPP
========================================================= */
function montarMensagemPedido(){
  const ids = Object.keys(carrinho);
  const observacao = document.getElementById("orderNote").value.trim();

  let linhas = [`Olá, ${NOME_LOJA}! 🌸 Gostaria de fazer o seguinte pedido:`, ""];

  ids.forEach(id => {
    const produto = produtos.find(p => p.id === id);
    const qtd = carrinho[id];
    linhas.push(`• ${qtd}x ${produto.nome} — ${formatarPreco(produto.preco * qtd)}`);
  });

  linhas.push("");
  linhas.push(`Total estimado: ${formatarPreco(totalValorCarrinho())}`);

  if (observacao){
    linhas.push("");
    linhas.push(`Observações: ${observacao}`);
  }

  linhas.push("");
  linhas.push("Aguardo a confirmação de disponibilidade e valor final. Obrigado(a)!");

  return linhas.join("\n");
}

function linkWhatsApp(mensagem){
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (Object.keys(carrinho).length === 0){
    alert("Adicione ao menos um item ao pedido antes de enviar pelo WhatsApp.");
    return;
  }
  const mensagem = montarMensagemPedido();
  window.open(linkWhatsApp(mensagem), "_blank");
});

/* Links de WhatsApp "genéricos" (sem itens) usados fora do carrinho */
function linkWhatsAppSimples(){
  const texto = `Olá, ${NOME_LOJA}! 🌸 Gostaria de saber mais sobre os produtos da floricultura.`;
  return linkWhatsApp(texto);
}
document.getElementById("floatWhatsBtn").href = linkWhatsAppSimples();
document.getElementById("mapWhatsBtn").href = linkWhatsAppSimples();
document.getElementById("footerWhatsLabel").textContent =
  `WhatsApp: (27) ${WHATSAPP_NUMERO.slice(4,9)}-${WHATSAPP_NUMERO.slice(9)}`;

/* =========================================================
   REVEAL EM SCROLL PARA SEÇÕES GERAIS
========================================================= */
function ativarRevealGeral(){
  const alvos = document.querySelectorAll(".section-heading, .steps li, .about-inner, .location-grid");
  alvos.forEach(el => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.15 });
  alvos.forEach(el => observer.observe(el));
}

/* =========================================================
   INICIALIZAÇÃO
========================================================= */
renderCatalogo();
atualizarCarrinho();
ativarRevealGeral();
