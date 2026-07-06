const API_BASE = 'http://localhost:5001/api';

// Sticky header shrink on scroll: toggles `.scrolled` on `.topbar`
(function(){
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;
  const threshold = 80;
  function onScroll(){
    const y = window.scrollY || window.pageYOffset;
    if (y > threshold) topbar.classList.add('scrolled'); else topbar.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

async function fetchProducts() {
  const res = await fetch(`${API_BASE}/menu`);
  return res.json();
}

function renderProducts(list) {
  const out = document.getElementById('products');
  if (!out) return;
  out.innerHTML = '';
  list.forEach(p => {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img src="${p.image || 'https://via.placeholder.com/300x140'}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="meta"><span class="badge">${p.category || 'general'}</span> <span>${p.seller? p.seller.name : 'Unknown'}</span></div>
      <p>${p.description.substring(0,100)}${p.description.length>100?'...':''}</p>
      <p><strong>$${p.price.toFixed(2)}</strong> <span style="float:right;color:#666">${p.quantity||0} in stock</span></p>
      <div style="margin-top:8px"><a href="product.html?id=${p._id}"><button>View</button></a></div>
    `;
    out.appendChild(el);
  });
}

// Home page
if (location.pathname.endsWith('index.html') || location.pathname.endsWith('/ecommerce/') || location.pathname.endsWith('/ecommerce')) {
  fetchProducts().then(renderProducts).catch(console.error);
  
  // Fetch and apply banner/category images from settings
  (async ()=>{
    try {
      const res = await fetch(`${API_BASE}/settings`);
      if (res.ok) {
        const s = await res.json();
        const banner = document.getElementById('featuredBanner');
        if (banner && s.featuredBanner) {
          banner.style.backgroundImage = `url('${s.featuredBanner}')`;
        }
        if (s.categories) {
          document.querySelectorAll('.category').forEach(cat => {
            const key = cat.dataset.name;
            const url = s.categories[key];
            if (url) cat.style.backgroundImage = `url('${url}')`;
          });
        }
      }
    } catch (e) {
      console.warn('Failed to load settings', e);
    }
  })();

  const searchForm = document.getElementById('searchForm');
  searchForm?.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const all = await fetchProducts();
    if (!q) return renderProducts(all);
    const filtered = all.filter(p => (p.name||'').toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q) || (p.description||'').toLowerCase().includes(q));
    renderProducts(filtered);
  });
}

// Product page
if (location.pathname.endsWith('product.html')) {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if (id) {
    fetch(`${API_BASE}/menu/${id}`).then(r=>r.json()).then(p=>{
      const el = document.getElementById('product');
      el.className = 'product-detail';
      const mainSrc = (p.images && p.images.length) ? p.images[0] : (p.image || 'https://via.placeholder.com/800x400');
      el.innerHTML = `
        <div>
          <img id="mainImage" src="${mainSrc}" alt="${p.name}">
          <div id="thumbs" class="thumbnails"></div>
        </div>
        <div>
          <h2>${p.name}</h2>
          <div class="meta"><span class="badge">${p.category||'general'}</span> <strong>$${p.price.toFixed(2)}</strong></div>
          <p>${p.description}</p>
          <p><em>${p.quantity || 0} available</em></p>
        </div>
      `;

      // build thumbnails
      const thumbs = document.getElementById('thumbs');
      const sources = (p.images && p.images.length) ? p.images : (p.image ? [p.image] : []);
      sources.forEach((src, i) => {
        const t = document.createElement('img');
        t.src = src;
        t.className = 'thumb';
        if (i === 0) t.classList.add('active');
        t.addEventListener('click', () => {
          document.getElementById('mainImage').src = src;
          document.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
          t.classList.add('active');
        });
        thumbs.appendChild(t);
      });
      document.getElementById('addToCart').addEventListener('click', ()=>{
        const cart = JSON.parse(localStorage.getItem('cart')||'[]');
        cart.push({id:p._id,name:p.name,price:p.price,qty:1});
        localStorage.setItem('cart',JSON.stringify(cart));
        alert('Added to cart');
      });

      // populate seller info panel
      const sellerBox = document.getElementById('sellerInfo');
      if (sellerBox) {
        const seller = p.seller || {};
        sellerBox.innerHTML = `<strong>Seller</strong>
          <div>${seller.name || 'Unknown'}</div>
          <div style="font-size:13px;color:#555">${seller.email? `<a href=\"mailto:${seller.email}\">Contact seller</a>`: 'No contact'}</div>`;
      }
    }).catch(console.error);
  }
}

// Sell page (create or edit)
if (location.pathname.endsWith('sell.html')) {
  const form = document.getElementById('sellForm');
    const fileInput = document.getElementById('imagesInput');
    const previewWrap = document.getElementById('previewWrap');
  const params = new URLSearchParams(location.search);
  const editId = params.get('id');

  fileInput?.addEventListener('change', ()=>{
    const f = fileInput.files && fileInput.files[0];
    if (!f) { preview.style.display='none'; preview.src=''; return; }
    preview.style.display = 'block';
    preview.src = URL.createObjectURL(f);
  });

  // If editing, fetch item and prefill
  if (editId) {
    (async ()=>{
      const res = await fetch(`${API_BASE}/menu/${editId}`);
      if (res.ok) {
        const p = await res.json();
        form.elements['name'].value = p.name || '';
        form.elements['description'].value = p.description || '';
        form.elements['price'].value = p.price || '';
        form.elements['category'].value = p.category || '';
        form.elements['quantity'].value = p.quantity || 0;
        if (p.image) { preview.src = p.image; preview.style.display = 'block'; }

        // add delete button for owner
        const del = document.createElement('button');
        del.type = 'button';
        del.style.marginLeft = '8px';
        del.textContent = 'Delete listing';
        form.appendChild(del);
        del.addEventListener('click', async ()=>{
          if (!confirm('Delete this listing?')) return;
          const token = localStorage.getItem('token');
          const dres = await fetch(`${API_BASE}/menu/${editId}`, { method: 'DELETE', headers: { ...(token?{Authorization:`Bearer ${token}`}: {}) } });
          if (dres.ok) { alert('Deleted'); location.href='seller.html'; }
          else { const j = await dres.json(); alert(j.error||'Failed to delete'); }
        });
      }
    })();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Build FormData to support file upload
    const formData = new FormData(form);
    formData.set('price', parseFloat(formData.get('price')));
    formData.set('quantity', parseInt(formData.get('quantity') || '0', 10));

    // requires user token in localStorage as 'token'
    const token = localStorage.getItem('token');
    const opts = {
      method: editId ? 'PUT' : 'POST',
      headers: {
        ...(token?{Authorization:`Bearer ${token}`}: {})
      },
      body: formData
    };
    const url = editId ? `${API_BASE}/menu/${editId}` : `${API_BASE}/menu`;
    const res = await fetch(url, opts);
    if (res.ok) {
      alert(editId ? 'Item updated' : 'Item published');
      location.href = 'seller.html';
    } else {
      const err = await res.json();
      alert('Error: '+(err.error||'Failed'));
    }
  });
}

// Seller dashboard page
if (location.pathname.endsWith('seller.html')) {
  const container = document.getElementById('myListings');
  const token = localStorage.getItem('token');
  if (!token) {
    container.innerHTML = `<p>Please <a href="login.html">login</a> as a seller to manage your listings.</p>`;
  } else {
    const load = async ()=>{
      const res = await fetch(`${API_BASE}/menu/mine`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) {
        container.innerHTML = `<p>Error loading listings. Make sure you're logged in as a seller.</p>`;
        return;
      }
      const items = await res.json();
      if (!items.length) { container.innerHTML = '<p>No listings yet.</p>'; return; }
      container.innerHTML = '';
      items.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${p.image||'https://via.placeholder.com/300x160'}" alt="${p.name}">
          <h3>${p.name}</h3>
          <div class="meta">$${p.price.toFixed(2)} — ${p.quantity||0} qty</div>
        `;
        const edit = document.createElement('a'); edit.href = `sell.html?id=${p._id}`; edit.innerHTML = '<button>Edit</button>';
        const del = document.createElement('button'); del.textContent = 'Delete'; del.style.marginLeft='8px';
        del.addEventListener('click', async ()=>{
          if (!confirm('Delete this listing?')) return;
          const dres = await fetch(`${API_BASE}/menu/${p._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
          if (dres.ok) { alert('Deleted'); load(); }
          else { const j = await dres.json(); alert(j.error||'Failed to delete'); }
        });
        const actions = document.createElement('div'); actions.style.marginTop='8px'; actions.appendChild(edit); actions.appendChild(del);
        card.appendChild(actions);
        container.appendChild(card);
      });
    };
    load();
  }
}

// Cart page
if (location.pathname.endsWith('cart.html')) {
  const out = document.getElementById('cartItems');
  const renderCart = ()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    out.innerHTML = cart.map((c,i)=>`<div class="card"><strong>${c.name}</strong> — $${c.price} × ${c.qty}</div>`).join('') || '<p>Cart empty</p>';
  };
  document.getElementById('clearCart').addEventListener('click', ()=>{localStorage.removeItem('cart');renderCart();});
  document.getElementById('checkout').addEventListener('click', ()=>{alert('Checkout is manual. Contact seller for payment/pickup.');});
  renderCart();
}

// Login/Register pages
if (location.pathname.endsWith('login.html')) {
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch(`${API_BASE}/auth/login`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const j = await res.json();
    if (res.ok) {
      localStorage.setItem('token', j.token);
      localStorage.setItem('user', JSON.stringify(j.user));
      alert('Logged in');
      location.href = 'index.html';
    } else {
      alert(j.error || 'Login failed');
    }
  });
}

if (location.pathname.endsWith('register.html')) {
  const form = document.getElementById('registerForm');
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch(`${API_BASE}/auth/register`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const j = await res.json();
    if (res.ok) {
      localStorage.setItem('token', j.token);
      localStorage.setItem('user', JSON.stringify(j.user));
      alert('Registered and logged in');
      location.href = 'index.html';
    } else {
      alert(j.error || 'Registration failed');
    }
  });
}

// Admin banner settings page
if (location.pathname.endsWith('admin-banner.html')) {
  const preview = document.getElementById('previewArea');
  const form = document.getElementById('settingsForm');

  async function load() {
    const res = await fetch(`${API_BASE}/settings`);
    if (!res.ok) return;
    const s = await res.json();
    // show previews
    preview.innerHTML = `
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <div style="min-width:300px"><h4>Featured</h4><img src="${s.featuredBanner}" style="width:320px;height:140px;object-fit:cover;border-radius:8px"></div>
        ${Object.keys(s.categories||{}).map(k=>`<div style="min-width:200px"><h4>${k}</h4><img src="${s.categories[k]}" style="width:200px;height:100px;object-fit:cover;border-radius:8px"></div>`).join('')}
      </div>`;
  }

  load();

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert('Admin token required in localStorage');
    const fd = new FormData(form);
    // map URL inputs for categories into a single JSON field
    const cats = {};
    ['clothes','bags','accessories','lifestyle'].forEach(k=>{
      const v = form.elements[`cat_${k}_url`]?.value;
      if (v) cats[k] = v;
    });
    if (Object.keys(cats).length) fd.set('categories', JSON.stringify(cats));

    const res = await fetch(`${API_BASE}/settings`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: fd });
    const j = await res.json();
    if (res.ok) { alert('Updated'); load(); } else { alert(j.error||'Failed'); }
  });
}
