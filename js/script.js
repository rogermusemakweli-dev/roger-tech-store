/* script.js
   Comportements généraux : navigation mobile, recherche, rendu des pages
*/

document.addEventListener('DOMContentLoaded', () => {
  // toggler menu mobile
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = document.getElementById('navLinks') || document.querySelector('.nav-links');
      if (nav) nav.classList.toggle('show');
    });
  });

  // mettre à jour compteurs du panier au chargement
  if (window.updateCartCountUI) updateCartCountUI();

  // Rendre produits sur index (featured), products page, product detail
  if (document.getElementById('featuredProducts')) {
    // Affiche les 3 premiers comme "populaires"
    const featured = PRODUCTS.slice(0, 3);
    const frag = document.createDocumentFragment();
    featured.forEach(p => frag.appendChild(renderProductCard(p)));
    document.getElementById('featuredProducts').appendChild(frag);
  }

  // Sur products.html : lire paramètre q pour filtrer
  if (document.getElementById('productsGrid')) {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || params.get('search') || '';
    populateProducts('productsGrid', q);
    // préremplir le champ search si présent
    const inpt = document.querySelector('#searchInputTop, #searchInput');
    if (inpt) inpt.value = q;
  }

  // Sur product.html : afficher détails basés sur id
  if (document.getElementById('productDetail')) {
    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const p = getProductById(id);
    const container = document.getElementById('productDetail');
    if (!p) {
      container.innerHTML = '<p>Produit introuvable. <a href="products.html">Retour aux produits</a></p>';
    } else {
      container.innerHTML = `
        <div class="image card">
          <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="meta">
          <h2>${p.name}</h2>
          <p>${p.description}</p>
          <div class="price" style="font-size:1.25rem; font-weight:800; margin-bottom:12px;">USD ${p.price.toFixed(2)}</div>
          <div style="display:flex; gap:12px; align-items:center;">
            <button id="btnAddProduct" class="btn btn-primary">Ajouter au panier</button>
            <a class="btn btn-outline" href="${p.externalLink}" target="_blank">Acheter / Page produit</a>
          </div>
        </div>
      `;
      document.getElementById('btnAddProduct').addEventListener('click', () => {
        addToCart(p.id, 1);
      });
    }
  }

  // Recherche : sur soumission de formulaire, aller à products.html?q=
  document.querySelectorAll('form.search-form').forEach(f => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (f.querySelector('input[name="q"]') || {}).value || '';
      location.href = `products.html?q=${encodeURIComponent(q)}`;
    });
    // aussi sur Enter dans input
    const input = f.querySelector('input[name="q"]');
    if (input) {
      input.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          f.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      });
    }
  });

  // Attacher boutons "Ajouter au panier" (rendus dynamiquement par products.js)
  // event delegation is handled in cart.js (bindAddButtons)
});
