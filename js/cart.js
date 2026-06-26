/* cart.js
   Gestion du panier via localStorage.
   Stockage: clé 'rts_cart' => tableau d'items { id, quantity }
   Fonctions publiques: addToCart, removeFromCart, updateQuantity, getCart
*/

/* Récupère le panier depuis localStorage */
function getCart() {
  try {
    const raw = localStorage.getItem('rts_cart');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Erreur lecture panier', e);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('rts_cart', JSON.stringify(cart));
  updateCartCountUI();
}

/* Ajoute un produit (ou augmente la quantité) */
function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) {
    alert('Produit introuvable.');
    return;
  }
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx > -1) cart[idx].quantity += qty;
  else cart.push({ id: productId, quantity: qty });
  saveCart(cart);
  animateAddToCart();
}

/* Supprime un produit */
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

/* Met à jour la quantité (>=1) */
function updateQuantity(productId, quantity) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx === -1) return;
  cart[idx].quantity = Math.max(1, Number(quantity) || 1);
  saveCart(cart);
}

/* Calcule le total (USD). Retourne { subtotal, total, itemCount } */
function calculateTotal() {
  const cart = getCart();
  let subtotal = 0;
  let itemCount = 0;
  cart.forEach(item => {
    const p = getProductById(item.id);
    if (p) {
      subtotal += p.price * item.quantity;
      itemCount += item.quantity;
    }
  });
  // Pas de taxes/delivery dans ce demo
  const total = subtotal;
  return { subtotal, total, itemCount };
}

/* Mise à jour visuelle du compteur dans la nav */
function updateCartCountUI() {
  const elList = document.querySelectorAll('.cart-count');
  const { itemCount } = calculateTotal();
  elList.forEach(el => el.textContent = itemCount);
}

/* Anime un petit retour visuel quand on ajoute */
function animateAddToCart() {
  // simple safe visual feedback
  const btn = document.querySelector('.btn-add[data-id]');
  if (btn) {
    btn.textContent = 'Ajouté ✓';
    setTimeout(() => btn.textContent = 'Ajouter au panier', 1200);
  }
  updateCartCountUI();
}

/* Rend le panier sur cart.html dans #cartContainer */
function renderCartOnPage() {
  const container = document.getElementById('cartContainer');
  if (!container) return;
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-container">
        <p>Votre panier est vide.</p>
        <a class="btn btn-primary" href="products.html">Continuer les achats</a>
      </div>`;
    updateCartCountUI();
    return;
  }
  const itemsHtml = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}">
        <div style="flex:1">
          <h3 style="margin-bottom:6px">${p.name}</h3>
          <p style="margin-bottom:8px">${p.description}</p>
          <div style="display:flex; gap:12px; align-items:center;">
            <div class="qty-control">
              <label>Qté</label>
              <input data-id="${p.id}" class="qty-input" type="number" min="1" value="${item.quantity}">
            </div>
            <div style="font-weight:700">USD ${ (p.price * item.quantity).toFixed(2) }</div>
            <button class="btn btn-outline btn-remove" data-id="${p.id}">Supprimer</button>
          </div>
        </div>
      </div>`;
  }).join('');
  const totals = calculateTotal();
  container.innerHTML = `
    <div class="cart-container">
      ${itemsHtml}
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px;">
        <div>
          <a class="btn btn-outline" href="products.html">Continuer les achats</a>
        </div>
        <div style="text-align:right">
          <div style="margin-bottom:8px">Articles: ${totals.itemCount}</div>
          <div style="font-size:1.15rem; font-weight:800">Total: USD ${totals.total.toFixed(2)}</div>
          <div style="margin-top:12px;">
            <button id="checkoutBtn" class="btn btn-primary">Commander</button>
          </div>
        </div>
      </div>
    </div>
  `;

  /* Attacher listeners pour qty change & remove */
  container.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const id = e.target.dataset.id;
      const q = Number(e.target.value) || 1;
      updateQuantity(id, q);
      renderCartOnPage();
    });
  });
  container.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.dataset.id;
      removeFromCart(id);
      renderCartOnPage();
    });
  });
  const checkoutBtn = document.getElementById('checkoutBtn');
  checkoutBtn && checkoutBtn.addEventListener('click', () => {
    // Démo simple: rediriger vers la première page de produit ou simuler paiement
    alert('Procéder au paiement (simulation). Merci pour votre achat !');
    // Vider le panier après "commande"
    saveCart([]);
    renderCartOnPage();
  });

  updateCartCountUI();
}

/* Bind global "Add to cart" buttons rendered dynamiquement */
function bindAddButtons() {
  document.body.addEventListener('click', (e) => {
    const b = e.target.closest('.btn-add');
    if (b) {
      const id = b.dataset.id;
      addToCart(id, 1);
      e.preventDefault();
    }
  });
}

/* Setup initial */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCountUI();
  bindAddButtons();
  renderCartOnPage();
});
