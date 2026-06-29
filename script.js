// Data Produk Resmi LaMode(a) (Sinkron 100% dari live MySQL Database)
const productsData = [
    { id: 24, name: 'Mississippi Satin Skirt', category: 'koleksi', price: 485000, img: 'https://down-id.img.susercontent.com/file/id-11134207-822wr-mlr9iumq1p8vb3.webp', color: 'Putih' },
    { id: 25, name: 'Sepatu Flatshoes Wanita Sofia Mashea Mesh Mary', category: 'koleksi', price: 179000, img: 'https://down-id.img.susercontent.com/file/id-11134207-822ws-mm0w03dhgkcie0@resize_w900_nl.webp', color: 'Krem' },
    { id: 26, name: 'Jaket Parasut Outfit Olahraga Wanita', category: 'koleksi', price: 188230, img: 'https://down-id.img.susercontent.com/file/id-11134207-822wo-mpj6thm8eu4rcf@resize_w900_nl.webp', color: 'Hijau Toska' },
    { id: 27, name: 'Ahlami-Noura Corptop Rajut', category: 'mix-match', price: 114000, img: 'https://down-id.img.susercontent.com/file/id-11134207-7qul9-li66vm3l3uxk18@resize_w900_nl.webp', color: 'Krem' },
    { id: 28, name: 'H&M Wanita Gaun berleher kapal', category: 'mix-match', price: 332405, img: 'https://down-id.img.susercontent.com/file/sg-11134201-81zw0-mmjwja18i8lf07@resize_w900_nl.webp', color: 'Biru' },
    { id: 29, name: 'H&M Wanita Celana Jogger', category: 'koleksi', price: 227924, img: 'https://down-id.img.susercontent.com/file/sg-11134201-8258l-mey4oao0thxg1d@resize_w900_nl.webp', color: 'Coklat' },
    { id: 30, name: 'H&M Wanita Celana panjang dengan tekstur rajut', category: 'mix-match', price: 474905, img: 'https://down-id.img.susercontent.com/file/sg-11134201-823pa-mognj7o3kftb7e@resize_w900_nl.webp', color: 'Hitam' },
    { id: 31, name: 'H&M Wanita Blus oversized', category: 'mix-match', price: 379905, img: 'https://down-id.img.susercontent.com/file/sg-11134201-81zw6-mmk3yfiiypl4dc@resize_w900_nl.webp', color: 'Coklat' },
    { id: 32, name: 'H&M Wanita Kemeja Denim Berpinggang', category: 'mix-match', price: 379924, img: 'https://down-id.img.susercontent.com/file/sg-11134201-8224s-mhr5dp8uy13449.webp', color: 'Biru' },
    { id: 33, name: 'H&M Wanita Atasan Jersey Lengan Panjang', category: 'mix-match', price: 129124, img: 'https://down-id.img.susercontent.com/file/sg-11134201-8225f-mhr52fugefwl9e@resize_w900_nl.webp', color: 'Coklat' },
    { id: 34, name: 'H&M Wanita Rok Midi Renda', category: 'mix-match', price: 379924, img: 'https://down-id.img.susercontent.com/file/sg-11134201-82612-mlg9i2q9icchbb@resize_w900_nl.webp', color: 'Putih' },
    { id: 35, name: 'H&M Wanita Rok plissé', category: 'mix-match', price: 569905, img: 'https://down-id.img.susercontent.com/file/sg-11134201-820lw-mnv484o959fq3a@resize_w900_nl.webp', color: 'Biru' },
    { id: 36, name: 'H&M Wanita Celana panjang dengan pinggang lebar dan kerutan', category: 'mix-match', price: 284805, img: 'https://down-id.img.susercontent.com/file/sg-11134201-81ztc-mn158m0735za76.webp', color: 'Hitam' },
    { id: 37, name: 'H&M Wanita Gaun dengan rok melebar dan tali tipis', category: 'mix-match', price: 474905, img: 'https://down-id.img.susercontent.com/file/sg-11134201-81zv0-mmk3y7rfy8039c@resize_w900_nl.webp', color: 'Putih' },
    { id: 38, name: 'H&M Wanita Gaun dengan detail tali', category: 'mix-match', price: 379905, img: 'https://down-id.img.susercontent.com/file/sg-11134201-81zv2-mmk3w4nhd3id67@resize_w900_nl.webp', color: 'Merah' },
    { id: 39, name: 'H&M Wanita Cardigan Rajut Pointelle Dengan Tudung', category: 'mix-match', price: 531924, img: 'https://down-id.img.susercontent.com/file/id-11134201-822wl-mmquzb596n7oe0.webp', color: 'Biru' },
    { id: 40, name: 'Sweater', category: 'koleksi', price: 15000, img: 'https://down-id.img.susercontent.com/file/id-11134201-7r98z-ly7x2o5zw0m860.webp', color: 'Hitam' }
];

let cart = JSON.parse(localStorage.getItem('lamodea_cart')) || [
    { ...productsData[0], qty: 1 } // Default item: Mississippi Satin Skirt
];
let wishlist = JSON.parse(localStorage.getItem('lamodea_wishlist')) || [];
let currentFilter = 'semua';
let mmState = { top: null, bottom: null };
let promoApplied = false;

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderKoleksi();
    renderMixMatch();
    renderCart();

    // Nav Tab Switcher
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const targetView = item.getAttribute('data-view');
            switchView(targetView);
        });
    });

    document.getElementById('nav-cart-btn').addEventListener('click', () => {
        switchView('keranjang');
    });

    // Filter Pills
    document.querySelectorAll('.pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.getAttribute('data-cat');
            renderKoleksi();
        });
    });
});

function switchView(viewId) {
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    
    const targetSec = document.getElementById(`view-${viewId}`);
    if (targetSec) targetSec.classList.add('active');

    const activeNav = document.querySelector(`.nav-item[data-view="${viewId}"]`);
    if (activeNav) activeNav.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderKoleksi() {
    const grid = document.getElementById('koleksi-grid');
    if (!grid) return;

    const filtered = currentFilter === 'semua' 
        ? productsData 
        : productsData.filter(p => p.category === currentFilter);

    grid.innerHTML = filtered.map(product => {
        const isLiked = wishlist.includes(product.id);
        return `
            <div class="p-card">
                <div class="p-img-wrap">
                    <img src="${product.img}" alt="${product.name}" />
                    <button class="p-wishlist ${isLiked ? 'liked' : ''}" onclick="toggleWishlist(${product.id}, this)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                    <button class="add-to-bag" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
                </div>
                <div class="p-info">
                    <span class="p-cat">${product.category.toUpperCase()} • ${product.color || 'Standard'}</span>
                    <h3 class="p-name">${product.name}</h3>
                    <div class="p-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleWishlist(id, btn) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        btn.classList.remove('liked');
    } else {
        wishlist.push(id);
        btn.classList.add('liked');
    }
    localStorage.setItem('lamodea_wishlist', JSON.stringify(wishlist));
}

function addToCart(id) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const exist = cart.find(item => item.id === id);
    if (exist) {
        exist.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    alert('🎉 Produk berhasil ditambahkan ke keranjang!');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function saveCart() {
    localStorage.setItem('lamodea_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
}

function updateCartBadge() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = totalQty;
}

function renderCart() {
    const list = document.getElementById('cart-list');
    const subtotalEl = document.getElementById('summary-subtotal');
    const discountEl = document.getElementById('summary-discount');
    const totalEl = document.getElementById('summary-total');

    if (!list) return;

    if (cart.length === 0) {
        list.innerHTML = `<p style="color:var(--text-muted); font-style:italic;">Keranjang belanja Anda masih kosong.</p>`;
    } else {
        list.innerHTML = cart.map(item => `
            <div class="cart-item-card">
                <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.3rem;">Warna: ${item.color || 'Standar'} • QTY: ${item.qty}</div>
                    <div class="cart-item-price">Rp ${(item.price * item.qty).toLocaleString('id-ID')}</div>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">Hapus</button>
            </div>
        `).join('');
    }

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const discount = promoApplied ? subtotal * 0.2 : 0;
    const total = subtotal - discount;

    if (subtotalEl) subtotalEl.innerText = `Rp ${subtotal.toLocaleString('id-ID')}`;
    if (discountEl) {
        discountEl.parentElement.style.display = promoApplied ? 'flex' : 'none';
        discountEl.innerText = `- Rp ${discount.toLocaleString('id-ID')}`;
    }
    if (totalEl) totalEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

function applyPromo() {
    const code = document.getElementById('promo-code').value.trim().toUpperCase();
    if (code === 'DISKON20') {
        promoApplied = true;
        alert('🎉 Promo DISKON20 berhasil digunakan (Potongan 20%)!');
    } else {
        promoApplied = false;
        alert('⚠️ Kode promo tidak valid! (Coba: DISKON20)');
    }
    renderCart();
}

/* ── MIX & MATCH STUDIO ── */
function renderMixMatch() {
    const topsContainer = document.getElementById('mm-tops-list');
    const bottomsContainer = document.getElementById('mm-bottoms-list');
    if (!topsContainer || !bottomsContainer) return;

    // Seluruh produk live masuk ke kedua kolom
    topsContainer.innerHTML = productsData.map(p => `
        <div class="m-item" onclick="selectMM('top', ${p.id}, this)">
            <img src="${p.img}" alt="${p.name}" />
            <div class="m-item-name">${p.name}</div>
            <div class="m-item-price">Rp ${p.price.toLocaleString('id-ID')}</div>
        </div>
    `).join('');

    bottomsContainer.innerHTML = productsData.map(p => `
        <div class="m-item" onclick="selectMM('bottom', ${p.id}, this)">
            <img src="${p.img}" alt="${p.name}" />
            <div class="m-item-name">${p.name}</div>
            <div class="m-item-price">Rp ${p.price.toLocaleString('id-ID')}</div>
        </div>
    `).join('');
}

function selectMM(slot, id, el) {
    const container = el.parentElement;
    container.querySelectorAll('.m-item').forEach(item => item.classList.remove('selected'));
    el.classList.add('selected');

    const product = productsData.find(p => p.id === id);
    mmState[slot] = product;

    const imgWrap = document.getElementById(`mm-${slot}-preview`);
    if (imgWrap) {
        imgWrap.innerHTML = `<img src="${product.img}" alt="${product.name}" />`;
        imgWrap.classList.add('visible');
    }

    updateMMTotal();
}

function updateMMTotal() {
    const totalEl = document.getElementById('mm-total-price');
    const btn = document.getElementById('mm-add-btn');
    
    let total = 0;
    if (mmState.top) total += mmState.top.price;
    if (mmState.bottom) total += mmState.bottom.price;

    if (totalEl) totalEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    if (btn) btn.disabled = !(mmState.top || mmState.bottom);
}

function addMMToCart() {
    if (mmState.top) addToCart(mmState.top.id);
    if (mmState.bottom) addToCart(mmState.bottom.id);
    switchView('keranjang');
}

function checkoutWA() {
    if (cart.length === 0) return alert('Keranjang Anda kosong!');
    let text = 'Halo LaModea, saya ingin memesan:\n\n';
    cart.forEach(item => {
        text += `- ${item.name} (${item.qty}x) = Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n`;
    });
    const total = document.getElementById('summary-total').innerText;
    text += `\nTotal Akhir: ${total}\nMohon info pembayaran selanjutnya.`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(text)}`, '_blank');
}

function checkoutShopee() {
    alert('Mengarahkan ke toko resmi Shopee LaModea...');
    window.open('https://shopee.co.id', '_blank');
}
