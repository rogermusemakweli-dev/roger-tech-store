/* products.js
   Contient les données produit et fonctions utilitaires pour afficher les produits.
   Images pointent maintenant vers les placeholders SVG fournis.
*/

// Liste des produits (id utilisé pour le panier et product.html?id=)
const PRODUCTS = [
  {
    id: "p-excel-powerpoint",
    name: "Guide des raccourcis Excel et PowerPoint",
    description: "Plus de 800 raccourcis indispensables pour maîtriser Microsoft Excel et PowerPoint et améliorer considérablement votre productivité.",
    price: 9.99,
    image: "images/product-excel-pp.svg",
    externalLink: "https://roger-tech-store.mymaketou.store/products/guide-des-raccourcis-excel-et-powerpoint"
  },
  {
    id: "p-windows-word-en",
    name: "The Ultimate Windows & Microsoft Word Keyboard Shortcuts Manual",
    description: "English edition containing more than 500 essential Windows and Microsoft Word keyboard shortcuts.",
    price: 7.99,
    image: "images/product-windows-word-en.svg",
    externalLink: "https://roger-tech-store.mymaketou.store/products/the-ultimate-windows-microsoft-word-keyboard-shortcuts-manual"
  },
  {
    id: "p-windows-word-fr",
    name: "Manuel secret des raccourcis Windows et Word indispensables",
    description: "Version française contenant plus de 500 raccourcis Windows et Microsoft Word indispensables.",
    price: 7.99,
    image: "images/product-windows-word-fr.svg",
    externalLink: "https://roger-tech-store.mymaketou.store/products/manuel-secret-des-raccourcis-windows-et-word-indispensables"
  }
];

/* Render cards into a container element */
function renderProductCard(product) {
  const el = document.createElement('article');
  el.className = 'card product-card';
  el.innerHTML = `
    <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
    <h3>${escapeHtml(product.name)}</h3>
    <p>${escapeHtml(product.description)}</p>
    <div class="price">USD ${product.price.toFixed(2)}</div>
    <div style="display:flex; gap:8px;">
      <a class="btn btn-outline" href="product.html?id=${encodeURIComponent(product.id)}">Voir le produit</a>
      <button class="btn btn-primary btn-add" data-id="${product.id}">Ajouter au panier</button>
    </div>
  `;
  return el;
}

/* Escape simple HTML to avoid injection (small helper) */
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m]));
}

/* Populate a list of products into a container by id, accepts optional filter string */
function populateProducts(containerId, filter = '') {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  const q = String(filter || '').trim().toLowerCase();
  const list = PRODUCTS.filter(p => {
    if (!q) return true;
    return (p.name + ' ' + p.description).toLowerCase().includes(q);
  });
  if (list.length === 0) {
    container.innerHTML = '<p>Aucun produit trouvé.</p>';
    return;
  }
  list.forEach(p => container.appendChild(renderProductCard(p)));
}

/* Return product by id */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

/* Expose PRODUCTS for debug if needed */
window.RTS_PRODUCTS = PRODUCTS;
