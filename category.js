/* ============================================================
   category.js — Dùng chung cho tất cả trang danh mục
   (gas.html, bep.html, nuoc.html, dien-lanh.html, v.v.)
   ============================================================ */

const ZALO_URL = 'https://zalo.me/0356709974';

const CATEGORY_PAGES = {
  'Gas & phụ kiện':    'gas.html',
  'Thiết bị bếp':      'bep.html',
  'Thiết bị nước':     'nuoc.html',
  'Điện lạnh':         'dien-lanh.html',
  'Thiết bị điện tử':  'dien-tu.html',
  'Thiết bị làm sạch': 'lam-sach.html',
  'Thiết bị điện':     'dien.html',
  'Gia dụng khác':     'khac.html'
};

/* ────────────────────────────────────────────────────────────
   1. GIỎ HÀNG — SIDEBAR & ĐẶT QUA ZALO
   ──────────────────────────────────────────────────────────── */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = getCart().reduce((s, i) => s + i.qty, 0);
  const el = document.querySelector('#cart a');
  if (el) el.textContent = '🛒 Giỏ hàng (' + total + ')';
}

function addToCart(name, price, img) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.name === name);
  if (idx > -1) {
    cart[idx].qty++;
  } else {
    cart.push({ name, price, img: img || 'giadung.png', qty: 1 });
  }
  saveCart(cart);
  showToast('✅ Đã thêm: ' + name);

  const badge = document.querySelector('#cart a');
  if (badge) {
    badge.style.transform = 'scale(1.12)';
    badge.style.background = '#d4b26a';
    setTimeout(() => {
      badge.style.transform = '';
      badge.style.background = '';
    }, 300);
  }
}

function changeQty(name, delta) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.name === name);
  if (idx > -1) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart(cart);
    renderCart();
  }
}

function removeItem(name) {
  saveCart(getCart().filter(i => i.name !== name));
  renderCart();
}

function clearCart() {
  if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm?')) {
    saveCart([]);
    renderCart();
  }
}

function checkoutViaZalo() {
  const cart = getCart();
  if (cart.length === 0) return;

  let total = 0;
  const lines = ['Chào cửa hàng, tôi muốn đặt các sản phẩm sau:'];

  cart.forEach((item, index) => {
    const numPrice = parseInt((item.price || '0').replace(/\./g, '').replace(/[^0-9]/g, ''), 10) || 0;
    total += numPrice * item.qty;
    lines.push(`${index + 1}. ${item.name} (SL: ${item.qty}) - ${item.price}`);
  });

  lines.push(`Tổng tạm tính: ${total.toLocaleString('vi-VN')}đ`);
  const message = lines.join('\n');

  if (navigator.clipboard) {
    navigator.clipboard.writeText(message).catch(() => {});
  }

  showToast('📋 Đã chép đơn hàng! Đang mở Zalo cửa hàng...');
  setTimeout(() => {
    window.open(ZALO_URL, '_blank', 'noopener');
  }, 800);
}

function openCart() {
  renderCart();
  document.getElementById('cart-sidebar').style.right = '0';
  document.getElementById('cart-overlay').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar').style.right = '-420px';
  document.getElementById('cart-overlay').style.display = 'none';
  document.body.style.overflow = '';
}

function buildCartSidebar() {
  if (document.getElementById('cart-sidebar')) return;

  const overlay = document.createElement('div');
  overlay.id = 'cart-overlay';
  overlay.onclick = closeCart;
  overlay.style.cssText = `
    display:none; position:fixed; inset:0;
    background:rgba(0,0,0,.45); z-index:9998;
  `;

  const sidebar = document.createElement('div');
  sidebar.id = 'cart-sidebar';
  sidebar.style.cssText = `
    position:fixed; top:0; right:-420px;
    width:420px; max-width:100vw; height:100vh;
    background:#fff; z-index:9999;
    box-shadow:-8px 0 40px rgba(0,0,0,.2);
    display:flex; flex-direction:column;
    transition:right .35s cubic-bezier(.4,0,.2,1);
    font-family:'Be Vietnam Pro',Arial,sans-serif;
  `;
  sidebar.innerHTML = `
    <div style="background:linear-gradient(135deg,#0a2342,#163966);padding:20px 24px;
                display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
      <div style="color:#fff;font-size:18px;font-weight:700;">🛒 Giỏ hàng của bạn</div>
      <button id="cart-close-btn"
        style="background:rgba(255,255,255,.15);border:none;color:#fff;
               width:36px;height:36px;border-radius:50%;font-size:22px;
               cursor:pointer;display:flex;align-items:center;justify-content:center;
               line-height:1;transition:.2s;">×</button>
    </div>
    <div id="cart-items-list" style="flex:1;overflow-y:auto;padding:16px;">
      <div id="cart-empty" style="text-align:center;padding:60px 20px;color:#9e9b94;">
        <div style="font-size:60px;margin-bottom:16px;">🛒</div>
        <div style="font-size:16px;font-weight:600;margin-bottom:8px;">Giỏ hàng trống</div>
        <div style="font-size:14px;">Hãy thêm sản phẩm vào giỏ hàng nhé!</div>
      </div>
    </div>
    <div id="cart-footer" style="display:none;border-top:1px solid #e2e0db;
                                  padding:20px 24px;background:#f9f7f2;flex-shrink:0;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <span style="font-size:15px;color:#6b6861;">Tổng tạm tính:</span>
        <span id="cart-total" style="font-size:22px;font-weight:700;color:#d4b26a;"></span>
      </div>
      <button id="cart-checkout-btn"
        style="width:100%;height:50px;background:linear-gradient(135deg,#0a2342,#163966);
               color:#fff;border:none;border-radius:14px;font-size:16px;font-weight:700;
               cursor:pointer;transition:.2s;font-family:inherit;">
        Gửi đơn qua Zalo →
      </button>
      <button id="cart-clear-btn"
        style="width:100%;height:40px;background:transparent;color:#9e9b94;
               border:1px solid #e2e0db;border-radius:12px;font-size:14px;
               cursor:pointer;margin-top:10px;transition:.2s;font-family:inherit;">
        Xóa tất cả
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(sidebar);

  document.getElementById('cart-close-btn').addEventListener('click', closeCart);
  document.getElementById('cart-clear-btn').addEventListener('click', clearCart);

  const checkoutBtn = document.getElementById('cart-checkout-btn');
  checkoutBtn.addEventListener('mouseenter', () => checkoutBtn.style.opacity = '.88');
  checkoutBtn.addEventListener('mouseleave', () => checkoutBtn.style.opacity = '1');
  checkoutBtn.addEventListener('click', checkoutViaZalo);

  const closeBtn = document.getElementById('cart-close-btn');
  closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'rgba(255,255,255,.3)');
  closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'rgba(255,255,255,.15)');

  const clearBtn = document.getElementById('cart-clear-btn');
  clearBtn.addEventListener('mouseenter', () => {
    clearBtn.style.borderColor = '#d4b26a';
    clearBtn.style.color = '#d4b26a';
  });
  clearBtn.addEventListener('mouseleave', () => {
    clearBtn.style.borderColor = '#e2e0db';
    clearBtn.style.color = '#9e9b94';
  });
}

function renderCart() {
  const cart   = getCart();
  const list   = document.getElementById('cart-items-list');
  const empty  = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '';
    list.appendChild(empty);
    empty.style.display = 'block';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';

  let html = '';
  let total = 0;

  cart.forEach(item => {
    const numPrice = parseInt((item.price || '0').replace(/\./g, '').replace(/[^0-9]/g, ''), 10) || 0;
    total += numPrice * item.qty;
    const safeName = item.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

    html += `
      <div style="display:flex;gap:14px;align-items:center;padding:14px;
                  border:1px solid #e2e0db;border-radius:16px;margin-bottom:12px;
                  background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.05);">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='giadung.png'"
          style="width:72px;height:72px;object-fit:contain;
                 border-radius:10px;background:#f9f7f2;flex-shrink:0;">
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:600;color:#1a1917;margin-bottom:4px;
                      white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${item.name}
          </div>
          <div style="font-size:15px;font-weight:700;color:#d4b26a;margin-bottom:8px;">
            ${item.price}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button onclick="changeQty('${safeName}',-1)"
              style="width:30px;height:30px;border:1px solid #e2e0db;border-radius:8px;
                     background:#f9f7f2;font-size:16px;cursor:pointer;font-weight:700;color:#0a2342;">−</button>
            <span style="font-size:15px;font-weight:700;min-width:24px;text-align:center;">
              ${item.qty}
            </span>
            <button onclick="changeQty('${safeName}',1)"
              style="width:30px;height:30px;border:1px solid #e2e0db;border-radius:8px;
                     background:#f9f7f2;font-size:16px;cursor:pointer;font-weight:700;color:#0a2342;">+</button>
          </div>
        </div>
        <button onclick="removeItem('${safeName}')"
          style="background:none;border:none;color:#9e9b94;font-size:20px;
                 cursor:pointer;padding:4px;border-radius:8px;transition:.2s;flex-shrink:0;"
          onmouseover="this.style.color='#c0392b';this.style.background='#fff0f0'"
          onmouseout="this.style.color='#9e9b94';this.style.background='none'">🗑</button>
      </div>`;
  });

  list.innerHTML = html;
  document.getElementById('cart-total').textContent = total.toLocaleString('vi-VN') + 'đ';
}

/* ────────────────────────────────────────────────────────────
   2. HỢP NHẤT LỌC + TÌM KIẾM + SẮP XẾP SẢN PHẨM
   ──────────────────────────────────────────────────────────── */
function initCatalogControls() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sortSelect = document.querySelector('.sort-select');
  const searchBtn  = document.querySelector('.search-btn');
  const searchInput= document.querySelector('.search-input');
  const searchCat  = document.querySelector('.search-category');
  const cards      = Array.from(document.querySelectorAll('.product-card'));
  const grid       = document.querySelector('.product-grid');
  const countEl    = document.querySelector('.product-count');
  const emptyEl    = document.querySelector('.empty-state');

  cards.forEach((card, idx) => {
    card.dataset.order = idx;
  });

  let activeFilter = 'all';

  function updateProductView(notifySearch = false) {
    const kw = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const sortVal = sortSelect ? sortSelect.value : 'default';

    const matched = [];
    const unmatched = [];

    cards.forEach(card => {
      const tag   = card.dataset.tag || '';
      const name  = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const brand = card.querySelector('.brand')?.textContent.toLowerCase() || '';

      const passTag = activeFilter === 'all' || tag === activeFilter;
      const passKw  = !kw || name.includes(kw) || brand.includes(kw);

      if (passTag && passKw) {
        card.classList.remove('hidden');
        matched.push(card);
      } else {
        card.classList.add('hidden');
        unmatched.push(card);
      }
    });

    matched.sort((a, b) => {
      const pa = parseFloat(a.dataset.price) || 0;
      const pb = parseFloat(b.dataset.price) || 0;
      const na = a.querySelector('h3')?.textContent || '';
      const nb = b.querySelector('h3')?.textContent || '';
      const oa = parseInt(a.dataset.order, 10) || 0;
      const ob = parseInt(b.dataset.order, 10) || 0;

      if (sortVal === 'price-asc')  return pa - pb;
      if (sortVal === 'price-desc') return pb - pa;
      if (sortVal === 'name-asc')   return na.localeCompare(nb, 'vi');
      return oa - ob;
    });

    if (grid) {
      matched.forEach(c => grid.appendChild(c));
      unmatched.forEach(c => grid.appendChild(c));
    }

    if (countEl) countEl.textContent = `Hiển thị ${matched.length} sản phẩm`;
    if (emptyEl) emptyEl.style.display = matched.length === 0 ? 'block' : 'none';

    if (notifySearch && kw) {
      showToast(matched.length > 0
        ? `🔍 Tìm thấy ${matched.length} sản phẩm`
        : '❌ Không tìm thấy sản phẩm phù hợp'
      );
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'all';
      updateProductView(false);
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => updateProductView(false));
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => updateProductView(true));
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') updateProductView(true);
    });
    searchInput.addEventListener('input', () => updateProductView(false));
  }

  /* Chuyển trang nếu khách chọn danh mục khác trên thanh tìm kiếm */
  if (searchCat) {
    const currentTitle = document.querySelector('.cate-hero h1')?.textContent.trim().toLowerCase() || '';
    searchCat.addEventListener('change', function () {
      const selected = this.value;
      if (selected !== 'Tất cả' && selected.toLowerCase() !== currentTitle && CATEGORY_PAGES[selected]) {
        window.location.href = CATEGORY_PAGES[selected];
      }
    });
  }

  updateProductView(false);
}

/* ────────────────────────────────────────────────────────────
   3. TOAST THÔNG BÁO
   ──────────────────────────────────────────────────────────── */
function showToast(msg) {
  let toast = document.getElementById('toast-notify');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notify';
    toast.style.cssText = `
      position:fixed; bottom:28px; left:50%;
      transform:translateX(-50%) translateY(80px);
      background:#0a2342; color:#fff;
      padding:13px 24px; border-radius:12px;
      font-size:14px; font-weight:500;
      z-index:99999; box-shadow:0 6px 20px rgba(0,0,0,.25);
      transition:transform .3s ease, opacity .3s ease;
      opacity:0; max-width:92vw; text-align:center;
      pointer-events:none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.transform = 'translateX(-50%) translateY(0)';
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    toast.style.opacity = '0';
  }, 2600);
}

/* ────────────────────────────────────────────────────────────
   4. SCROLL LÊN ĐẦU TRANG
   ──────────────────────────────────────────────────────────── */
function initScrollTop() {
  let btn = document.getElementById('scroll-top');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'scroll-top';
    btn.innerHTML = '&#8679;';
    btn.setAttribute('aria-label', 'Lên đầu trang');
    document.body.appendChild(btn);
  }
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0';
    btn.style.transform = window.scrollY > 400 ? 'scale(1)' : 'scale(.8)';
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ────────────────────────────────────────────────────────────
   5. MOBILE MENU
   ──────────────────────────────────────────────────────────── */
function initMobileMenu() {
  const menu = document.getElementById('menu');
  if (!menu) return;
  const ul = menu.querySelector('ul');
  if (!ul) return;

  const btn = document.createElement('button');
  btn.id = 'hamburger';
  btn.setAttribute('aria-label', 'Mở menu');
  btn.innerHTML = '<i class="fa fa-bars"></i> Menu';
  btn.style.cssText = `
    display:none; width:95%; padding:10px 16px;
    background:transparent; border:1px solid rgba(255,255,255,.3);
    color:#d8e6f0; font-size:16px; font-weight:600;
    border-radius:8px; cursor:pointer; text-align:left;
    margin:8px auto;
  `;
  ul.parentElement.insertBefore(btn, ul);

  const dropdown = menu.querySelector('.dropdown');
  const dropdownLink = dropdown ? dropdown.querySelector('a') : null;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = ul.classList.toggle('mob-open');
    btn.innerHTML = open
      ? '<i class="fa fa-times"></i> Đóng menu'
      : '<i class="fa fa-bars"></i> Menu';
  });

  if (dropdown && dropdownLink) {
    dropdownLink.addEventListener('click', e => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle('active');
      }
    });
  }

  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) {
      ul.classList.remove('mob-open');
      if (dropdown) dropdown.classList.remove('active');
      btn.innerHTML = '<i class="fa fa-bars"></i> Menu';
    }
  });

  const style = document.createElement('style');
  style.textContent = `
    @media(max-width:768px){
      #hamburger{display:block!important;}
      #menu > ul{display:none!important;flex-direction:column;width:100%!important;padding-bottom:8px;}
      #menu > ul.mob-open{display:flex!important;}
      #menu > ul > li > a{padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08);}
      #menu .submenu{
        position:static!important;transform:none!important;
        width:100%!important;box-shadow:none!important;
        border-radius:0!important;background:#061c38!important;
        padding:0!important;display:none!important;
        opacity:1!important;visibility:visible!important;pointer-events:auto!important;
      }
      #menu .dropdown.active .submenu{
        display:flex!important;flex-direction:column;
      }
      #menu .submenu li a{
        background:#061c38!important;color:#d8e6f0!important;
        padding-left:28px!important;border-bottom:1px solid rgba(255,255,255,.05);
      }
      #menu .submenu li a:hover{
        background:#163966!important;color:#f5edcc!important;
      }
    }
  `;
  document.head.appendChild(style);
}

/* ────────────────────────────────────────────────────────────
   KHỞI ĐỘNG
   ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildCartSidebar();
  updateCartBadge();

  const cartLink = document.querySelector('#cart a');
  if (cartLink) {
    cartLink.style.cursor = 'pointer';
    cartLink.addEventListener('click', e => { e.preventDefault(); openCart(); });
  }

  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const card  = btn.closest('.product-card');
      const name  = card.querySelector('h3')?.textContent.trim() || 'Sản phẩm';
      const price = card.querySelector('.price')?.textContent.trim() || '';
      const img   = card.querySelector('img')?.src || 'giadung.png';
      addToCart(name, price, img);
    });
  });

  initCatalogControls();
  initScrollTop();
  initMobileMenu();
});