const image = {
  boloPoteChoconinho: "assets/bolinho-choconinho.jpg",
  vulcaoNinho: "assets/vulcao-ninho.jpg",
  vulcaoChocolate: "assets/vulcao-chocolate.jpg",
  brownieNutellaOreo: "assets/brownie-nutella-oreo.jpg",
  brownieNutellaKitkat: "assets/foto-corrigida.jpg",
  brownieNinhoOreo: "assets/brownie-ninho-oreo.jpg",
  brownieNinhoNutella: "assets/brownie-ninho-nutella.jpg",
  ninhoFrutas: "assets/bolinho-noinho-frutasvermelhas.jpg",
  ninhoNutella: "assets/ninho-nutella.jpg",
  abacaxiTrufado: "assets/abacaxi-trufado.jpg",
  prestigio: "assets/prestigio.jpg",
  copoFelicidadeSuperChocolate: "assets/copo-felicidade-super-chocolate.jpg",
  brigadeiro: "assets/brigadeiro.jpg",
  cenouraChocolate: "assets/cenoura-com-chocolate.jpg",
  pudim: "assets/pudim-individual.jpg",
  pudimCompartilhar: "assets/pudim-compartilhar.jpg",
  tortaHolandesa: "assets/torta-holandesa-individual.jpg",
  tortaHolandesaTravessa: "assets/torta-holandesa-travessa.jpg",
  bombomUva: "assets/bombom-uva-travessa.webp",
  bombomMorango: "assets/bombom-morango-travessa.webp",
  paveChocolate: "assets/pave-chocolate-travessa.jpg",
  banoffee: "assets/banoffe-na-travessa.webp",
  mousseLimao: "assets/mousse-limao.jpg",
  cheesecakeFrutasVermelhas: "assets/cheesecake-frutas-vermelhas.png",
  mousseMaracuja: "assets/mousse-maracuja.jpg",
  banoffeePote: "assets/banoffee-pote.png",
  tortaFrangoRequeijao: "assets/torta-frango-requeijao.jpe",
  tortaPalmito: "assets/torta-palmito.jpe",
  bolo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
  mousse: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80",
  chocolate: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
  travessa: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",
};

function makeProduct(id, name, description, category, tag, price, photo) {
  return { id, name, description, category, tag, price, image: photo, alt: name, photoNote: null };
}

const products = [
  makeProduct("vulcao-ninho", "Vulcão de chocolate com Ninho", "Bolinho vulcão • cobertura de Ninho", "Vulcões", "Cobertura de Ninho", 22, image.vulcaoNinho),
  makeProduct("vulcao-chocolate", "Vulcão de chocolate", "Bolinho vulcão • cobertura de chocolate", "Vulcões", "Cobertura de chocolate", 22, image.vulcaoChocolate),
  makeProduct("brownie-nutella-oreo", "Nutella com Oreo", "Brownie com cobertura de Nutella e Oreo", "Brownies", "Nutella + Oreo", 19, image.brownieNutellaOreo),
  makeProduct("brownie-nutella-kitkat", "Nutella com Kit Kat", "Brownie com cobertura de Nutella e Kit Kat", "Brownies", "Nutella + Kit Kat", 19, image.brownieNutellaKitkat),
  makeProduct("brownie-ninho-oreo", "Ninho com Oreo", "Brownie com cobertura de Ninho e Oreo", "Brownies", "Ninho + Oreo", 18, image.brownieNinhoOreo),
  makeProduct("brownie-ninho-nutella", "Nutella com Ninho", "Brownie com cobertura de Ninho e Nutella", "Brownies", "Ninho + Nutella", 19, image.brownieNinhoNutella),
  makeProduct("ninho-frutas", "Ninho com frutas vermelhas", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.ninhoFrutas),
  makeProduct("ninho-nutella", "Ninho com Nutella", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 18, image.ninhoNutella),
  makeProduct("banoffee-pote", "Banoffee no pote", "Banana, doce de leite e chantilly • 220 g", "Bolo de pote", "220 g", 15, image.banoffeePote),
  makeProduct("mousse-chocolate", "Mousse de chocolate", "Porção individual • 120 g", "Mousses", "120 g", 16, "assets/mousse-chocolate.jpg"),
  makeProduct("choconinho", "Choconinho", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.boloPoteChoconinho),
  makeProduct("abacaxi-trufado", "Abacaxi trufado", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.abacaxiTrufado),
  makeProduct("prestigio", "Prestígio", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.prestigio),
  makeProduct("brigadeiro", "Brigadeiro", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.brigadeiro),
  makeProduct("cenoura-chocolate", "Cenoura com chocolate", "Bolo de pote • 220 g", "Bolo de pote", "220 g", 15, image.cenouraChocolate),
  makeProduct("mousse-limao", "Mousse de limão", "Porção individual • 180 g", "Mousses", "180 g", 14, image.mousseLimao),
  { ...makeProduct("mousse-maracuja", "Mousse de maracujá", "Porção individual • 180 g", "Mousses", "180 g", 15, image.mousseMaracuja), photoNote: null },
  makeProduct("pudim-individual", "Pudim", "Porção individual • 110 g", "Outros", "110 g", 8, image.pudim),
  makeProduct("torta-individual", "Torta holandesa", "Porção individual • 110 g", "Outros", "110 g", 8, image.tortaHolandesa),
  { ...makeProduct("copinho-super-chocolate", "Copo da felicidade super chocolate", "Brownie em cubos, creme de Ninho trufado e Nutella original • Porção individual • 150 g", "Outros", "150 g", 16, image.copoFelicidadeSuperChocolate), photoNote: null },
  makeProduct("pudim-familia", "Pudim para compartilhar", "Pudim de leite • 1,1 kg", "Travessas", "1,1 kg", 50, image.pudimCompartilhar),
  makeProduct("torta-holandesa-travessa", "Torta holandesa na travessa", "Sob encomenda • 2 kg", "Travessas", "2 kg", 100, image.tortaHolandesaTravessa),
  makeProduct("bombom-uva", "Bombom de uva na travessa", "Uvas frescas, creme e cobertura de chocolate • 2 kg.", "Travessas", "2 kg", 100, image.bombomUva),
  makeProduct("bombom-morango", "Bombom de morango na travessa", "Morangos, creme e cobertura de chocolate • 2 kg.", "Travessas", "2 kg", 100, image.bombomMorango),
  makeProduct("pave-chocolate", "Pavê de chocolate", "Camadas cremosas para dividir e aproveitar • 2 kg.", "Travessas", "2 kg", 100, image.paveChocolate),
  { ...makeProduct("cheesecake-travessa", "Cheesecake de frutas vermelhas", "Cheesecake cremoso servido na travessa • 2 kg.", "Travessas", "2 kg", 120, image.cheesecakeFrutasVermelhas), photoNote: null },
  makeProduct("banoffee", "Banoffee", "Banana, doce de leite e chantilly na travessa • 2 kg.", "Travessas", "2 kg", 100, image.banoffee),
  makeProduct("torta-frango-requeijao", "Torta de frango com requeijão", "Torta salgada de frango com requeijão • 2 kg • Sob encomenda", "Salgados", "2 kg", 80, image.tortaFrangoRequeijao),
  makeProduct("torta-palmito", "Torta de palmito", "Torta salgada de palmito • 2 kg • Sob encomenda", "Salgados", "2 kg", 80, image.tortaPalmito),
];

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const productGrid = document.querySelector("#product-grid");
const categoryList = document.querySelector("#category-list");
const searchInput = document.querySelector("#search-input");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const cartToggle = document.querySelector("#cart-toggle");
const cartClose = document.querySelector("#cart-close");
const cartDrawer = document.querySelector("#cart-drawer");
const cartBackdrop = document.querySelector("#cart-backdrop");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartFooter = document.querySelector("#cart-footer");
const cartTotal = document.querySelector("#cart-total");
const cartTotalLabel = document.querySelector("#cart-total-label");
const checkoutHint = document.querySelector("#checkout-hint");
const checkoutButton = document.querySelector("#checkout-button");
const printButton = document.querySelector("#print-button");
const customerName = document.querySelector("#customer-name");
const customerPhone = document.querySelector("#customer-phone");
const printMeta = document.querySelector("#print-meta");
const printItems = document.querySelector("#print-items");
const printTotal = document.querySelector("#print-total");
const toast = document.querySelector("#toast");
const whatsappNumber = "5519989382712";

let activeCategory = "Todos";
let cart = new Map();
let toastTimer;

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
    const matchesQuery = `${product.name} ${product.description} ${product.category}`
      .toLocaleLowerCase("pt-BR")
      .includes(query);
    return matchesCategory && matchesQuery;
  });

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.alt}" loading="lazy" />
        <span class="product-tag">${product.tag}</span>
        ${product.photoNote ? `<span class="product-photo-note">${product.photoNote}</span>` : ""}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${product.price === null ? "Consulte" : currency.format(product.price)}</span>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Adicionar ${product.name} à sacola">
            <span aria-hidden="true">+</span> Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "delícia" : "delícias"}`;
  emptyState.hidden = filtered.length !== 0;
  productGrid.hidden = filtered.length === 0;
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-open");
  cartClose.focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
  cartToggle.focus();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function updateCart() {
  const entries = [...cart.entries()];
  const quantity = entries.reduce((sum, [, count]) => sum + count, 0);
  const total = entries.reduce((sum, [id, count]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product.price ?? 0) * count;
  }, 0);
  const hasUnpricedItems = entries.some(([id]) => products.find((item) => item.id === id).price === null);

  cartCount.textContent = quantity;
  cartToggle.setAttribute("aria-label", `Abrir sacola com ${quantity} ${quantity === 1 ? "item" : "itens"}`);
  cartEmpty.hidden = quantity > 0;
  cartFooter.hidden = quantity === 0;
  cartItems.innerHTML = entries.map(([id, count]) => {
    const product = products.find((item) => item.id === id);
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="" />
        <div>
          <h3>${product.name}</h3>
          <span class="cart-item-price">${product.price === null ? "Preço a confirmar" : `${currency.format(product.price)} cada`}</span>
          <div class="quantity-control" aria-label="Quantidade de ${product.name}">
            <button type="button" data-quantity="-1" data-id="${id}" aria-label="Remover uma unidade de ${product.name}">−</button>
            <span>${count}</span>
            <button type="button" data-quantity="1" data-id="${id}" aria-label="Adicionar uma unidade de ${product.name}">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-remove="${id}" aria-label="Remover ${product.name} da sacola">×</button>
      </article>
    `;
  }).join("");
  cartTotalLabel.textContent = hasUnpricedItems ? "Subtotal parcial" : "Total do pedido";
  cartTotal.textContent = currency.format(total);
  checkoutHint.textContent = hasUnpricedItems
    ? "Há itens sem preço definido; confirme o valor com a Jo pelo WhatsApp."
    : "O pedido será preparado para você enviar pelo WhatsApp.";
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  categoryList.querySelectorAll(".category-chip").forEach((chip) => {
    const isActive = chip === button;
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  updateCart();
  showToast(`${product.name} adicionado à sacola ♡`);
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
  } else if (quantityButton) {
    const id = quantityButton.dataset.id;
    const nextQuantity = (cart.get(id) || 0) + Number(quantityButton.dataset.quantity);
    if (nextQuantity <= 0) cart.delete(id);
    else cart.set(id, nextQuantity);
  } else {
    return;
  }
  updateCart();
});

cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.querySelector("#back-to-menu").addEventListener("click", () => {
  closeCart();
  document.querySelector("#cardapio").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
});

printButton.addEventListener("click", () => {
  if (cart.size === 0) {
    showToast("Adicione pelo menos um item antes de imprimir.");
    return;
  }

  const name = customerName.value.trim();
  const phone = customerPhone.value.trim();
  const now = new Date();
  const date = now.toLocaleDateString("pt-BR");
  const time = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  const entries = [...cart.entries()];
  const total = entries.reduce((sum, [id, count]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product.price ?? 0) * count;
  }, 0);
  const hasUnpricedItems = entries.some(([id]) => products.find((item) => item.id === id).price === null);

  printMeta.innerHTML = `
    <p><strong>Data:</strong> ${date} - ${time}</p>
    <p><strong>Cliente:</strong> ${name || "Não informado"}</p>
    <p><strong>Telefone:</strong> ${phone || "Não informado"}</p>
  `;
  printItems.innerHTML = entries.map(([id, count]) => {
    const product = products.find((item) => item.id === id);
    const lineTotal = product.price === null ? "A confirmar" : currency.format(product.price * count);
    return `
      <div class="print-item">
        <div><strong>${count}x ${product.name}</strong><small>${product.description}</small></div>
        <strong>${lineTotal}</strong>
      </div>
    `;
  }).join("");
  printTotal.innerHTML = hasUnpricedItems
    ? `<strong>Subtotal parcial:</strong><strong>${currency.format(total)}</strong><small>Há itens com preço a confirmar</small>`
    : `<strong>Total:</strong><strong>${currency.format(total)}</strong>`;

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
  const itemLines = entries.map(([id, count]) => {
    const product = products.find((item) => item.id === id);
    const lineTotal = product.price === null ? "A confirmar" : currency.format(product.price * count);
    return `<div class="item"><div><strong>${count}x ${escapeHtml(product.name)}</strong><small>${escapeHtml(product.description)}</small></div><strong>${lineTotal}</strong></div>`;
  }).join("");
  const totalHtml = hasUnpricedItems
    ? `<strong>Subtotal parcial:</strong><strong>${currency.format(total)}</strong><small>Há itens com preço a confirmar</small>`
    : `<strong>Total:</strong><strong>${currency.format(total)}</strong>`;

  const printFrame = document.createElement("iframe");
  printFrame.title = "Comanda Jo's Home";
  printFrame.style.position = "fixed";
  printFrame.style.width = "80mm";
  printFrame.style.height = "0";
  printFrame.style.border = "0";
  document.body.appendChild(printFrame);
  const printDocument = printFrame.contentDocument;
  printDocument.open();
  printDocument.write(`<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Comanda Jo's Home</title><style>
    @page { size: 80mm auto; margin: 4mm; }
    * { box-sizing: border-box; }
    body { width: 72mm; margin: 0 auto; color: #000; background: #fff; font-family: "Courier New", monospace; font-size: 13px; }
    .header { text-align: center; }
    .header img { width: 28mm; height: 28mm; object-fit: cover; border-radius: 50%; }
    .header h1 { margin: 2mm 0 0; font-size: 20px; }
    .header p { margin: 1mm 0 3mm; font-size: 13px; }
    .meta p { margin: 1mm 0; }
    .divider { margin: 3mm 0; border-top: 1px dashed #000; }
    .item { display: grid; grid-template-columns: 1fr auto; gap: 3mm; margin: 2mm 0; font-size: 13px; }
    .item small { display: block; margin-top: 1mm; }
    .total { display: grid; grid-template-columns: 1fr auto; font-size: 15px; }
    .total small { grid-column: 1 / -1; margin-top: 1mm; font-size: 10px; }
    footer { margin-top: 5mm; text-align: center; }
  </style></head><body>
    <header class="header"><img src="${location.origin}${location.pathname.replace(/[^/]*$/, "")}assets/logo-jos-home.jpeg" alt=""><h1>JO'S HOME</h1><p>COMANDA DE PEDIDO</p></header>
    <div class="meta"><p><strong>Data:</strong> ${date} - ${time}</p><p><strong>Cliente:</strong> ${escapeHtml(name || "Não informado")}</p><p><strong>Telefone:</strong> ${escapeHtml(phone || "Não informado")}</p></div>
    <div class="divider"></div>${itemLines}<div class="divider"></div><div class="total">${totalHtml}</div><footer>Feito com carinho ♡</footer>
  </body></html>`);
  printDocument.close();
  printFrame.onload = () => {
    printFrame.contentWindow.focus();
    printFrame.contentWindow.print();
    window.setTimeout(() => printFrame.remove(), 1000);
  };
});

checkoutButton.addEventListener("click", () => {
  const lines = [...cart.entries()].map(([id, count]) => {
    const product = products.find((item) => item.id === id);
    const price = product.price === null
      ? "preço a confirmar"
      : `${currency.format(product.price)} cada — ${currency.format(product.price * count)}`;
    return `• ${count}x ${product.name} (${product.description}) — ${price}`;
  });
  const total = [...cart.entries()].reduce((sum, [id, count]) => {
    return sum + (products.find((item) => item.id === id).price ?? 0) * count;
  }, 0);
  const hasUnpricedItems = [...cart.keys()].some((id) => products.find((item) => item.id === id).price === null);
  const totalLine = hasUnpricedItems
    ? `Subtotal parcial dos itens com preço informado: ${currency.format(total)}\nPor favor, confirme os valores dos itens marcados como "preço a confirmar".`
    : `Total: ${currency.format(total)}`;
  const message = `Olá, Jo! Gostaria de fazer este pedido:\n\n${lines.join("\n")}\n\n${totalLine}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();
updateCart();
