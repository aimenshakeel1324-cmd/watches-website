 'use strict';

  /* ======= PRODUCT DATA ======= */
  const allProducts = [
    // MEN
    { id:1, name:'Submariner Date — Black', brand:'Rolex', gender:'men', price:8800, old:9500, img:'mens1.jpg', badge:'8%', badgeClass:'', desc:'The iconic Rolex Submariner in stainless steel with a black ceramic bezel. Water resistant to 300m with Cerachrom insert.', movement:'Automatic', caseMaterial:'Oyster Steel', waterResistance:'300m', caseDiameter:'41mm' },
    { id:2, name:'Speedmaster Moonwatch', brand:'Omega', gender:'men', price:6500, old:7000, img:'mens2.jpg', badge:'sale', badgeClass:'black', desc:'The watch worn on the moon. Manual-winding calibre 3861 with Co-Axial escapement and Master Chronometer certification.', movement:'Manual Wind', caseMaterial:'Stainless Steel', waterResistance:'50m', caseDiameter:'42mm' },
    { id:3, name:'GMT-Master II Pepsi', brand:'Rolex', gender:'men', price:10800, old:11500, img:'mens101.jpg', badge:'new', badgeClass:'pink', desc:'Iconic bi-colour red/blue Cerachrom bezel, perfect for travellers needing dual-timezone tracking.', movement:'Automatic', caseMaterial:'Oystersteel', waterResistance:'100m', caseDiameter:'40mm' },
    { id:4, name:"Pilot's Watch Chronograph", brand:'IWC', gender:'men', price:8400, old:9200, img:'mens3.jpg', badge:'sale', badgeClass:'black', desc:'Inspired by aviation heritage. Features in-house chronograph movement with anti-magnetic soft iron cage.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'60m', caseDiameter:'43mm' },
    { id:5, name:'Black Bay 58 Bronze', brand:'Tudor', gender:'men', price:3800, old:4100, img:'mens8.jpg', badge:'new', badgeClass:'pink', desc:'Vintage-inspired dive watch in warm bronze case, developing a unique patina over time. MT5400 in-house movement.', movement:'Automatic', caseMaterial:'Bronze', waterResistance:'200m', caseDiameter:'39mm' },
    { id:6, name:'Navitimer 01 — 46mm', brand:'Breitling', gender:'men', price:8100, old:9000, img:'mens7.jpg', badge:'sale', badgeClass:'black', desc:'The pilot watch with slide rule bezel. Chronograph functions meet aviation precision with the in-house B01 movement.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'30m', caseDiameter:'46mm' },
    { id:7, name:'Carrera Heuer-02', brand:'TAG Heuer', gender:'men', price:4800, old:5300, img:'mens5.jpg', badge:'sale', badgeClass:'black', desc:'Racing-inspired chronograph with column-wheel and vertical clutch. Iconic Carrera design with modern movement.', movement:'Automatic', caseMaterial:'Steel', waterResistance:'100m', caseDiameter:'42mm' },
    { id:8, name:'El Primero 36,000 VPH', brand:'Zenith', gender:'men', price:7500, old:8200, img:'mens4.jpg', badge:'', badgeClass:'', desc:'Home to the legendary high-frequency El Primero movement. Measures time to 1/10th of a second.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'100m', caseDiameter:'42mm' },
    { id:9, name:'Royal Oak Offshore Chrono', brand:'Audemars Piguet', gender:'men', price:20500, old:22000, img:'mens12.jpg', badge:'new', badgeClass:'pink', desc:"Bold and avant-garde, the Royal Oak Offshore's Grande Tapisserie dial and octagonal bezel are unmistakable.", movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'100m', caseDiameter:'44mm' },
    { id:10, name:'Master Ultra Thin Moon', brand:'Jaeger-LeCoultre', gender:'men', price:11400, old:12800, img:'mens16.jpg', badge:'', badgeClass:'', desc:'Refined ultra-thin case with a poetic moonphase display. The epitome of watchmaking elegance.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'50m', caseDiameter:'39mm' },

    // WOMEN
    { id:11, name:'Datejust 31 — Diamond Dial', brand:'Rolex', gender:'women', price:12800, old:14500, img:'women1.jpg', badge:'new', badgeClass:'pink', desc:"Rolex's iconic Datejust with diamond-set dial. Feminine proportions, everlasting elegance in Rolesor.", movement:'Automatic', caseMaterial:'Rolesor (Steel & Gold)', waterResistance:'100m', caseDiameter:'31mm' },
    { id:12, name:'Tank Must — Rose Gold', brand:'Cartier', gender:'women', price:4800, old:5400, img:'women2.jpg', badge:'8%', badgeClass:'', desc:'Timeless art deco silhouette in warm rose gold-plated finish. An emblem of Cartier elegance since 1917.', movement:'Quartz', caseMaterial:'ADLC-coated Steel', waterResistance:'30m', caseDiameter:'29mm' },
    { id:13, name:'Constellation — Mother of Pearl', brand:'Omega', gender:'women', price:5200, old:5800, img:'women3.jpg', badge:'sale', badgeClass:'black', desc:"Omega's Constellation with luminous mother-of-pearl dial, diamond hour markers and integrated bracelet.", movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'50m', caseDiameter:'29mm' },
    { id:14, name:'Nautilus Ladies — Blue Dial', brand:'Patek Philippe', gender:'women', price:29500, old:33000, img:'women4.jpg', badge:'', badgeClass:'', desc:"The ladies' Nautilus with mesmerising sunburst blue dial and integrated steel bracelet. Pure horological art.", movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'60m', caseDiameter:'35mm' },
    { id:15, name:'Lady-Datejust 28 — Everose', brand:'Rolex', gender:'women', price:15200, old:16800, img:'women5.jpg', badge:'new', badgeClass:'pink', desc:"Rolex's exclusive Everose gold with diamond-paved bezel. Femininity and precision in perfect harmony.", movement:'Automatic', caseMaterial:'18ct Everose Gold', waterResistance:'100m', caseDiameter:'28mm' },
    { id:16, name:'Ballon Bleu de Cartier', brand:'Cartier', gender:'women', price:7800, old:8600, img:'women6.jpg', badge:'sale', badgeClass:'black', desc:'The signature cabochon crown safeguarded by the curved lugs. A balloon-like case of exceptional beauty.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'30m', caseDiameter:'33mm' },
    { id:17, name:'Calatrava Ladies — Gold', brand:'Patek Philippe', gender:'women', price:22000, old:25000, img:'women7.jpg', badge:'', badgeClass:'', desc:"Patek Philippe's purist dress watch for ladies. Rose gold case, guilloche dial, hand-stitched alligator strap.", movement:'Automatic', caseMaterial:'18ct Rose Gold', waterResistance:'30m', caseDiameter:'33mm' },
    { id:18, name:'Aqua Terra Ladies', brand:'Omega', gender:'women', price:5600, old:6200, img:'women8.jpg', badge:'8%', badgeClass:'', desc:'Versatile and contemporary, the Aqua Terra for ladies pairs Co-Axial precision with lifestyle aesthetics.', movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'150m', caseDiameter:'34mm' },
    { id:19, name:'Happy Sport — Diamond', brand:'Chopard', gender:'women', price:9200, old:10500, img:'women9.jpg', badge:'new', badgeClass:'pink', desc:"Chopard's iconic creation with freely floating diamonds between the crystals. Joyful and playful luxury.", movement:'Automatic', caseMaterial:'Stainless Steel', waterResistance:'30m', caseDiameter:'36mm' },
    { id:20, name:'Air King Ladies Pearl', brand:'Rolex', gender:'women', price:7400, old:8200, img:'women12.jpg', badge:'sale', badgeClass:'black', desc:'A tribute to the pioneers of aviation, now with pearl dial in an elegant, understated design for women.', movement:'Automatic', caseMaterial:'Oystersteel', waterResistance:'100m', caseDiameter:'34mm' },

    // KIDS
    { id:21, name:'Junior Explorer — Blue', brand:'Rolex Junior', gender:'kids', price:850, old:980, img:'kids1.jpg', badge:'new', badgeClass:'pink', desc:'A durable youth watch inspired by the Explorer legend. Scratch-resistant crystal and oyster-style strap.', movement:'Automatic', caseMaterial:'316L Steel', waterResistance:'100m', caseDiameter:'34mm' },
    { id:22, name:'Color Pop Digital', brand:'Swatch Kids', gender:'kids', price:120, old:150, img:'kids2.jpg', badge:'sale', badgeClass:'black', desc:'Fun, vibrant and virtually unbreakable. LED display with interchangeable silicone straps in 8 colours.', movement:'Digital Quartz', caseMaterial:'BioSourced Plastic', waterResistance:'30m', caseDiameter:'36mm' },
    { id:23, name:'Mini Submariner', brand:'Tudor Junior', gender:'kids', price:1200, old:1400, img:'kids3.jpg', badge:'8%', badgeClass:'', desc:"A properly sized version of Tudor's beloved dive watch for young enthusiasts aged 8-14.", movement:'Quartz', caseMaterial:'Stainless Steel', waterResistance:'200m', caseDiameter:'36mm' },
    { id:24, name:'Smart Activity Tracker', brand:'Garmin Kids', gender:'kids', price:280, old:320, img:'kids4.jpg', badge:'new', badgeClass:'pink', desc:'GPS tracking, step counter, heart rate and SOS function. Parents can monitor activity via companion app.', movement:'GPS Smart', caseMaterial:'Reinforced Polymer', waterResistance:'50m', caseDiameter:'40mm' },
    { id:25, name:'Adventure Quartz — Green', brand:'Timex Youth', gender:'kids', price:95, old:120, img:'kids5.jpg', badge:'sale', badgeClass:'black', desc:'Built tough for outdoor adventures. Luminous hands, shock-resistant and comfortable fabric strap.', movement:'Quartz', caseMaterial:'Resin', waterResistance:'50m', caseDiameter:'35mm' },
    { id:26, name:'Rainbow Dial — First Watch', brand:'Swatch', gender:'kids', price:75, old:90, img:'kids6.jpg', badge:'', badgeClass:'', desc:"A child's very first timepiece. Easy-read dial with colourful hour indicators and lightweight design.", movement:'Quartz', caseMaterial:'Bio-Sourced Plastic', waterResistance:'30m', caseDiameter:'34mm' },
    { id:27, name:'Junior Pilot — Black', brand:'IWC Junior', gender:'kids', price:680, old:780, img:'kids7.jpg', badge:'8%', badgeClass:'', desc:'Aviation-inspired design for young explorers. Anti-reflective crystal and legible Arabic numeral dial.', movement:'Quartz', caseMaterial:'Stainless Steel', waterResistance:'30m', caseDiameter:'36mm' },
    { id:28, name:'Glow Dark Dino', brand:'Fossil Kids', gender:'kids', price:65, old:80, img:'kids8.jpg', badge:'sale', badgeClass:'black', desc:'Fun dinosaur motif with glow-in-the-dark hands. Teaches time-reading in a playful, engaging way.', movement:'Quartz', caseMaterial:'Alloy', waterResistance:'50m', caseDiameter:'32mm' },
    { id:29, name:'Space Mission Digital', brand:'Casio Kids', gender:'kids', price:55, old:70, img:'kids9.jpg', badge:'new', badgeClass:'pink', desc:'Stopwatch, alarm, countdown timer and LED backlight. Shock-resistant design for active children.', movement:'Digital Quartz', caseMaterial:'Resin', waterResistance:'50m', caseDiameter:'38mm' },
    { id:30, name:'Mini Royal — Pink', brand:'AP Junior', gender:'kids', price:1850, old:2100, img:'kids10.jpg', badge:'new', badgeClass:'pink', desc:'Miniaturised Royal Oak silhouette for the next generation. Pink dial and stainless steel integrated bracelet.', movement:'Quartz', caseMaterial:'Stainless Steel', waterResistance:'50m', caseDiameter:'33mm' },
  ];

  /* ======= CART & WISHLIST STATE ======= */
  let cart = [];
  let wishlist = [];

  function updateCounts() {
    const cc = cart.reduce((a,i) => a + i.qty, 0);
    const wc = wishlist.length;
    ['cartCount','mobileCartCount'].forEach(id => { const el = document.getElementById(id); if(el) el.textContent = cc; });
    ['wishlistCount','mobileWishlistCount'].forEach(id => { const el = document.getElementById(id); if(el) el.textContent = wc; });
  }

  function addToCart(productId) {
    const p = allProducts.find(x => x.id === productId);
    if (!p) return;
    const existing = cart.find(x => x.id === productId);
    if (existing) { existing.qty++; } else { cart.push({...p, qty:1}); }
    updateCounts();
    renderCart();
    openCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(x => x.id !== productId);
    updateCounts();
    renderCart();
  }

  function toggleWishlist(productId) {
    const idx = wishlist.findIndex(x => x.id === productId);
    if (idx > -1) { wishlist.splice(idx,1); } else { const p = allProducts.find(x => x.id === productId); if(p) wishlist.push(p); }
    updateCounts();
    renderWishlist();
  }

  function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const totalSection = document.getElementById('cartTotal');
    if (!cart.length) {
      container.innerHTML = '<div class="cart-empty"><ion-icon name="bag-handle-outline"></ion-icon><p>Your cart is empty</p></div>';
      totalSection.style.display = 'none';
      return;
    }
    let html = '';
    let subtotal = 0;
    cart.forEach(item => {
      subtotal += item.price * item.qty;
      html += `<div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name} ${item.qty > 1 ? '(×'+item.qty+')' : ''}</p>
          <p class="cart-item-brand">${item.brand}</p>
          <p class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><ion-icon name="trash-outline"></ion-icon></button>
      </div>`;
    });
    container.innerHTML = html;
    document.getElementById('subtotalVal').textContent = '$' + subtotal.toLocaleString();
    document.getElementById('totalVal').textContent = '$' + subtotal.toLocaleString();
    totalSection.style.display = 'block';
  }

  function renderWishlist() {
    const container = document.getElementById('wishlistItemsContainer');
    if (!wishlist.length) {
      container.innerHTML = '<div class="cart-empty"><ion-icon name="heart-outline"></ion-icon><p>Your wishlist is empty</p></div>';
      return;
    }
    let html = '';
    wishlist.forEach(item => {
      html += `<div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-brand">${item.brand}</p>
          <p class="cart-item-price">$${item.price.toLocaleString()}</p>
        </div>
        <button class="cart-item-remove" onclick="toggleWishlist(${item.id})"><ion-icon name="trash-outline"></ion-icon></button>
      </div>`;
    });
    container.innerHTML = html;
  }

  function openCart() { document.getElementById('cartPanel').classList.add('open'); document.querySelector('[data-overlay]').classList.add('active'); }
  function closeCart() { document.getElementById('cartPanel').classList.remove('open'); document.querySelector('[data-overlay]').classList.remove('active'); }
  function openWishlist() { document.getElementById('wishlistPanel').classList.add('open'); document.querySelector('[data-overlay]').classList.add('active'); }
  function closeWishlist() { document.getElementById('wishlistPanel').classList.remove('open'); document.querySelector('[data-overlay]').classList.remove('active'); }

  document.getElementById('cartOpenBtn').addEventListener('click', openCart);
  document.getElementById('mobileCartBtn').addEventListener('click', openCart);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
  document.getElementById('wishlistOpenBtn').addEventListener('click', openWishlist);
  document.getElementById('mobileWishlistBtn').addEventListener('click', openWishlist);
  document.getElementById('wishlistCloseBtn').addEventListener('click', closeWishlist);

  /* ======= PRODUCT DETAIL MODAL ======= */
  let currentDetailProduct = null;

  function openProductDetail(productId) {
    const p = allProducts.find(x => x.id === productId);
    if (!p) return;
    currentDetailProduct = p;
    document.getElementById('detailImg').src = p.img;
    document.getElementById('detailBrand').textContent = p.brand;
    document.getElementById('detailName').textContent = p.name;
    document.getElementById('detailPrice').textContent = '$' + p.price.toLocaleString();
    document.getElementById('detailOldPrice').textContent = 'Was $' + p.old.toLocaleString();
    document.getElementById('detailDesc').textContent = p.desc;
    document.getElementById('detailSpecs').innerHTML = `
      <div class="spec-row"><span class="spec-label">Movement</span><span class="spec-value">${p.movement}</span></div>
      <div class="spec-row"><span class="spec-label">Case Material</span><span class="spec-value">${p.caseMaterial}</span></div>
      <div class="spec-row"><span class="spec-label">Case Diameter</span><span class="spec-value">${p.caseDiameter}</span></div>
      <div class="spec-row"><span class="spec-label">Water Resistance</span><span class="spec-value">${p.waterResistance}</span></div>
    `;
    document.getElementById('productDetailModal').classList.add('open');
  }

  document.getElementById('detailClose').addEventListener('click', () => { document.getElementById('productDetailModal').classList.remove('open'); });
  document.getElementById('detailAddCart').addEventListener('click', () => { if(currentDetailProduct) { addToCart(currentDetailProduct.id); document.getElementById('productDetailModal').classList.remove('open'); } });
  document.getElementById('detailAddWishlist').addEventListener('click', () => { if(currentDetailProduct) toggleWishlist(currentDetailProduct.id); });
  document.getElementById('productDetailModal').addEventListener('click', function(e) { if(e.target === this) this.classList.remove('open'); });

  /* ======= RENDER PRODUCT CARD ======= */
  function createProductCard(p) {
    const badge = p.badge ? `<p class="showcase-badge angle ${p.badgeClass}">${p.badge}</p>` : '';
    return `<div class="showcase" style="border:1px solid var(--steel);background:var(--charcoal);overflow:hidden;transition:border-color 0.3s ease;">
      <div class="showcase-banner" style="position:relative;overflow:hidden;">
        <img src="${p.img}" alt="${p.name}" width="300" class="product-img" style="width:100%;height:220px;object-fit:cover;display:block;">
        ${badge}
        <div class="showcase-actions" style="position:absolute;top:10px;right:10px;transform:translateX(50px);transition:0.3s;">
          <button class="btn-action" onclick="toggleWishlist(${p.id})" title="Wishlist" style="display:block;background:var(--charcoal);color:var(--silver);margin-bottom:5px;border:1px solid var(--steel);padding:7px;cursor:pointer;"><ion-icon name="heart-outline"></ion-icon></button>
          <button class="btn-action" onclick="openProductDetail(${p.id})" title="Quick View" style="display:block;background:var(--charcoal);color:var(--silver);margin-bottom:5px;border:1px solid var(--steel);padding:7px;cursor:pointer;"><ion-icon name="eye-outline"></ion-icon></button>
          <button class="btn-action" onclick="addToCart(${p.id})" title="Add to Cart" style="display:block;background:var(--charcoal);color:var(--silver);border:1px solid var(--steel);padding:7px;cursor:pointer;"><ion-icon name="bag-add-outline"></ion-icon></button>
        </div>
      </div>
      <div class="showcase-content" style="padding:15px 18px 18px;">
        <a href="#" class="showcase-category" style="color:var(--gold);font-size:0.65rem;font-weight:600;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;display:block;">${p.brand}</a>
        <h3 style="color:var(--light-silver);font-size:0.8rem;font-weight:300;letter-spacing:0.5px;margin-bottom:8px;line-height:1.4;">${p.name}</h3>
        <div style="display:flex;color:var(--gold);margin-bottom:8px;font-size:12px;">
          <ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star"></ion-icon><ion-icon name="star-half-outline"></ion-icon>
        </div>
        <div style="display:flex;gap:10px;font-size:0.85rem;">
          <p style="font-weight:700;color:var(--gold);">$${p.price.toLocaleString()}</p>
          <del style="color:var(--silver);">$${p.old.toLocaleString()}</del>
        </div>
      </div>
    </div>`;
  }

  /* ======= RENDER SECTIONS ======= */
  function renderGenderGrids() {
    ['men','women','kids'].forEach(gender => {
      const grid = document.getElementById(gender + 'Grid');
      if (!grid) return;
      const products = allProducts.filter(p => p.gender === gender);
      grid.innerHTML = products.map(p => createProductCard(p)).join('');
      addHoverEffects(grid);
    });
  }

  function renderMainGrid() {
    const grid = document.getElementById('mainProductGrid');
    if (!grid) return;
    const featured = allProducts.filter(p => p.id <= 12);
    grid.innerHTML = featured.map(p => createProductCard(p)).join('');
    addHoverEffects(grid);
  }

  function addHoverEffects(container) {
    container.querySelectorAll('.showcase').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.borderColor = 'var(--gold)';
        const actions = card.querySelector('.showcase-actions');
        if (actions) actions.style.transform = 'translateX(0)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'var(--steel)';
        const actions = card.querySelector('.showcase-actions');
        if (actions) actions.style.transform = 'translateX(50px)';
      });
    });
  }

  renderGenderGrids();
  renderMainGrid();

  /* ======= GENDER TABS ======= */
  const tabBtns = document.querySelectorAll('.gender-tab-btn');
  const tabContents = document.querySelectorAll('.gender-tab-content');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + tab).classList.add('active');
    });
  });

  /* ======= SEARCH ======= */
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');

  searchInput.addEventListener('input', function() {
    const query = this.value.trim().toLowerCase();
    if (query.length < 2) { searchDropdown.classList.remove('active'); return; }
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query)
    ).slice(0,5);
    if (!results.length) { searchDropdown.classList.remove('active'); return; }
    searchDropdown.innerHTML = results.map(p => `
      <div class="search-result-item" onclick="openProductDetail(${p.id}); searchDropdown.classList.remove('active');">
        <img src="${p.img}" alt="${p.name}">
        <div class="search-result-info">
          <p class="search-result-name">${p.name}</p>
          <p class="search-result-brand">${p.brand} · ${p.gender.charAt(0).toUpperCase()+p.gender.slice(1)}</p>
        </div>
        <p class="search-result-price">$${p.price.toLocaleString()}</p>
      </div>
    `).join('');
    searchDropdown.classList.add('active');
  });

  document.addEventListener('click', (e) => {
    if (!document.getElementById('searchInput').contains(e.target) && !searchDropdown.contains(e.target)) {
      searchDropdown.classList.remove('active');
    }
  });

  /* ======= MODAL ======= */
  const modal = document.querySelector('[data-modal]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');
  const modalCloseOverlay = document.querySelector('[data-modal-overlay]');
  const modalCloseFunc = () => modal.classList.add('closed');
  modalCloseOverlay.addEventListener('click', modalCloseFunc);
  modalCloseBtn.addEventListener('click', modalCloseFunc);

  /* ======= TOAST ======= */
  const notificationToast = document.querySelector('[data-toast]');
  const toastCloseBtn = document.querySelector('[data-toast-close]');
  toastCloseBtn.addEventListener('click', () => notificationToast.classList.add('closed'));

  /* ======= MOBILE MENU ======= */
  const overlay = document.querySelector('[data-overlay]');
  const mobileMenuOpenBtns = document.querySelectorAll('[data-mobile-menu-open-btn]');
  const mobileMenus = document.querySelectorAll('[data-mobile-menu]');
  const mobileMenuCloseBtns = document.querySelectorAll('[data-mobile-menu-close-btn]');

  for (let i = 0; i < mobileMenuOpenBtns.length; i++) {
    mobileMenuOpenBtns[i].addEventListener('click', () => {
      mobileMenus[i] && mobileMenus[i].classList.add('active');
      overlay.classList.add('active');
    });
    mobileMenuCloseBtns[i] && mobileMenuCloseBtns[i].addEventListener('click', () => {
      mobileMenus[i] && mobileMenus[i].classList.remove('active');
      overlay.classList.remove('active');
    });
  }

  overlay.addEventListener('click', () => {
    mobileMenus.forEach(m => m.classList.remove('active'));
    overlay.classList.remove('active');
    closeCart();
    closeWishlist();
  });

  /* ======= ACCORDION ======= */
  const accordionBtns = document.querySelectorAll('[data-accordion-btn]');
  accordionBtns.forEach((btn, i) => {
    btn.addEventListener('click', function() {
      const submenu = this.nextElementSibling;
      if (!submenu) return;
      const isOpen = submenu.classList.contains('active');
      document.querySelectorAll('[data-accordion]').forEach(a => { a.classList.remove('active'); });
      document.querySelectorAll('[data-accordion-btn]').forEach(b => b.classList.remove('active'));
      if (!isOpen) { submenu.classList.add('active'); this.classList.add('active'); }
    });
  });

  /* ======= SIDEBAR ACCORDION ======= */
  const sidebarBtns = document.querySelectorAll('.sidebar-accordion-menu[data-accordion-btn]');
  sidebarBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const submenu = this.nextElementSibling;
      if (!submenu) return;
      submenu.classList.toggle('active');
      this.classList.toggle('active');
    });
  });

  /* ======= COUNTDOWN ======= */
  let secs = 30;
  setInterval(() => {
    secs = (secs - 1 + 60) % 60;
    const s1 = document.getElementById('s1');
    if (s1) s1.textContent = String(secs).padStart(2,'0');
  }, 1000);