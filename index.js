/* ============================================================
   index.js — Trang chủ cửa hàng Đồ Gia Dụng & Gas Gia Đình
   Tự động đồng bộ SĐT, link Gọi điện & link Zalo từ admin.html
   ============================================================ */

const STORAGE_KEY = 'giadung_store_data_v1';

function loadStoreData() {
  const defaultData = window.DEFAULT_STORE_DATA || { storeInfo: {}, categories: [], products: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const saved = JSON.parse(raw);
    if (defaultData.updatedAt && (!saved.updatedAt || defaultData.updatedAt > saved.updatedAt)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
      return defaultData;
    }
    return saved;
  } catch (e) {
    return defaultData;
  }
}

let storeData = loadStoreData();
let selectedCategoryId = 'all';
let searchKeyword = '';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatPhoneDisplay(rawDigits) {
  if (rawDigits.length === 10) {
    return rawDigits.replace(/(\d{4})(\d{3})(\d{3})/, '$1.$2.$3');
  }
  if (rawDigits.length === 11) {
    return rawDigits.replace(/(\d{4})(\d{3})(\d{4})/, '$1.$2.$3');
  }
  return rawDigits;
}

/* ────────────────────────────────────────────────────────────
   1. CẬP NHẬT THÔNG TIN CỬA HÀNG, SỐ ĐIỆN THOẠI & LINK ZALO
   ──────────────────────────────────────────────────────────── */
function renderStoreInfo() {
  const info = storeData.storeInfo || {};

  if (info.name) {
    const el = document.getElementById('store-name-header');
    if (el) el.textContent = info.name;
  }
  if (info.slogan) {
    const el = document.getElementById('hero-slogan');
    if (el) el.textContent = `"${info.slogan}"`;
  }
  if (info.subSlogan) {
    const el = document.getElementById('hero-sub');
    if (el) el.textContent = info.subSlogan;
  }
  if (info.hours) {
    const h1 = document.getElementById('store-hours-top');
    const h2 = document.getElementById('store-hours-loc');
    if (h1) h1.textContent = info.hours;
    if (h2) h2.textContent = info.hours;
  }
  if (info.address) {
    const addr = document.getElementById('store-address-loc');
    if (addr) addr.textContent = info.address;
  }

  /* Đồng bộ toàn bộ Số điện thoại & Zalo trên trang */
  const rawPhone = String(info.phone || '0356709974').replace(/[^0-9]/g, '') || '0356709974';
  const prettyPhone = formatPhoneDisplay(rawPhone);
  const zaloUrl = 'https://zalo.me/' + rawPhone;

  /* 1. Cập nhật tất cả nút & link gọi điện (tel:) */
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.setAttribute('href', 'tel:' + rawPhone);
    if (link.classList.contains('btn-header-call')) {
      link.innerHTML = `<i class="fa-solid fa-phone"></i> ${prettyPhone}`;
    } else if (link.closest('.loc-list')) {
      link.textContent = prettyPhone;
    }
  });

  /* 2. Cập nhật tất cả nút & link Zalo */
  document.querySelectorAll('a[href*="zalo.me"]').forEach(link => {
    link.setAttribute('href', zaloUrl);
    if (link.closest('#footer')) {
      link.textContent = `Zalo: ${prettyPhone}`;
    }
  });

  /* 3. Cập nhật số điện thoại hiển thị trong phần Footer */
  const footerCols = document.querySelectorAll('#footer .footer-col p');
  footerCols.forEach(p => {
    if (p.innerHTML.includes('Hotline / Zalo:')) {
      p.innerHTML = p.innerHTML.replace(/Hotline \/ Zalo:\s*[0-9.\s]+/, `Hotline / Zalo: ${prettyPhone}`);
    }
  });
}

/* Hỗ trợ thông báo khi bấm nút Gọi trên máy tính/laptop */
function initCallFeedback() {
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
      const rawPhone = (link.getAttribute('href') || '').replace('tel:', '');
      const prettyPhone = formatPhoneDisplay(rawPhone);
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (!isMobile) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(rawPhone).catch(() => {});
        }
        showToast(`📞 SĐT cửa hàng: ${prettyPhone} (Đã chép số — trên điện thoại sẽ tự gọi ngay)`);
      }
    });
  });
}

/* ────────────────────────────────────────────────────────────
   2. THANH CHỌN NHANH Ô DANH MỤC & NÚT TRƯỢT TRÁI/PHẢI
   ──────────────────────────────────────────────────────────── */
function renderCategoryChips() {
  const wrap = document.getElementById('category-chips');
  const footerList = document.getElementById('footer-categories');
  if (!wrap) return;

  const prevScroll = wrap.scrollLeft;
  const categories = storeData.categories || [];

  let chipsHtml = `
    <button type="button" class="chip-btn ${selectedCategoryId === 'all' ? 'active' : ''}" data-cate="all">
      🏠 Tất cả (${storeData.products.length})
    </button>
  `;

  let footerHtml = '';

  categories.forEach(cate => {
    const count = storeData.products.filter(p => p.categoryId === cate.id).length;
    chipsHtml += `
      <button type="button" class="chip-btn ${selectedCategoryId === cate.id ? 'active' : ''}" data-cate="${escapeHtml(cate.id)}">
        ${escapeHtml(cate.icon || '📦')} ${escapeHtml(cate.name)} (${count})
      </button>
    `;
    footerHtml += `<li><a href="#cate-${escapeHtml(cate.id)}">${escapeHtml(cate.name)}</a></li>`;
  });

  wrap.innerHTML = chipsHtml;
  wrap.scrollLeft = prevScroll;
  if (footerList) footerList.innerHTML = footerHtml;

  wrap.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCategoryId = btn.dataset.cate;
      renderCategoryChips();
      renderCatalog();

      const root = document.getElementById('catalog-root');
      if (root) {
        const y = root.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  });

  updateChipsArrows();
}

function updateChipsArrows() {
  const wrap = document.getElementById('category-chips');
  const prevBtn = document.getElementById('chips-prev');
  const nextBtn = document.getElementById('chips-next');
  if (!wrap || !prevBtn || !nextBtn) return;

  const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 4;
  if (!hasOverflow) {
    prevBtn.classList.add('hidden');
    nextBtn.classList.add('hidden');
    return;
  }

  prevBtn.classList.toggle('hidden', wrap.scrollLeft <= 4);
  nextBtn.classList.toggle('hidden', wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 4);
}

function initChipsScroll() {
  const wrap = document.getElementById('category-chips');
  const prevBtn = document.getElementById('chips-prev');
  const nextBtn = document.getElementById('chips-next');
  if (!wrap || !prevBtn || !nextBtn) return;

  prevBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: -240, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    wrap.scrollBy({ left: 240, behavior: 'smooth' });
  });

  wrap.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      wrap.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let hasDragged = false;

  wrap.addEventListener('mousedown', e => {
    isDown = true;
    hasDragged = false;
    startX = e.pageX - wrap.offsetLeft;
    scrollStart = wrap.scrollLeft;
    wrap.style.scrollBehavior = 'auto';
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    wrap.style.scrollBehavior = 'smooth';
  });

  wrap.addEventListener('mousemove', e => {
    if (!isDown) return;
    const x = e.pageX - wrap.offsetLeft;
    const walk = x - startX;
    if (Math.abs(walk) > 5) {
      hasDragged = true;
      e.preventDefault();
      wrap.scrollLeft = scrollStart - walk;
    }
  });

  wrap.addEventListener('click', e => {
    if (hasDragged) {
      e.stopPropagation();
      hasDragged = false;
    }
  }, true);

  wrap.addEventListener('scroll', updateChipsArrows);
  window.addEventListener('resize', updateChipsArrows);
  setTimeout(updateChipsArrows, 150);
}

/* ────────────────────────────────────────────────────────────
   3. RENDER CÁC Ô DANH MỤC & SẢN PHẨM
   ──────────────────────────────────────────────────────────── */
function renderCatalog() {
  const root = document.getElementById('catalog-root');
  const emptyBox = document.getElementById('empty-search');
  if (!root) return;

  const categories = storeData.categories || [];
  const products = storeData.products || [];
  const kw = searchKeyword.trim().toLowerCase();

  let html = '';
  let totalMatched = 0;

  categories.forEach(cate => {
    if (selectedCategoryId !== 'all' && selectedCategoryId !== cate.id) return;

    const cateProducts = products.filter(p => {
      if (p.categoryId !== cate.id) return false;
      if (!kw) return true;
      const inName = (p.name || '').toLowerCase().includes(kw);
      const inBrand = (p.brand || '').toLowerCase().includes(kw);
      const inDesc = (p.desc || '').toLowerCase().includes(kw);
      return inName || inBrand || inDesc;
    });

    if (kw && cateProducts.length === 0) return;

    totalMatched += cateProducts.length;

    let cardsHtml = '';
    if (cateProducts.length === 0) {
      cardsHtml = `
        <div style="grid-column: 1 / -1; text-align:center; padding:24px; color:#66635c; font-size:14px; background:#faf9f6; border-radius:12px;">
          Ô danh mục này chưa có sản phẩm nào.
        </div>
      `;
    } else {
      cateProducts.forEach(p => {
        const isInStock = p.status !== 'out-of-stock';
        const statusClass = isInStock ? 'status-in' : 'status-out';
        const statusLabel = isInStock ? '● Sẵn hàng' : '● Tạm hết';

        cardsHtml += `
          <article class="product-card" data-id="${escapeHtml(p.id)}">
            <div>
              <div class="p-thumb" onclick="openProductModal('${escapeHtml(p.id)}')">
                <span class="p-status-badge ${statusClass}">${statusLabel}</span>
                <img src="${escapeHtml(p.img || 'giadung.png')}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='giadung.png'">
              </div>
              <div class="p-brand">${escapeHtml(p.brand || 'Gia dụng gia đình')}</div>
              <h3 class="p-name" onclick="openProductModal('${escapeHtml(p.id)}')">${escapeHtml(p.name)}</h3>
              <div class="p-price">${escapeHtml(p.price || 'Liên hệ')}</div>
            </div>
            <div class="p-actions">
              <button type="button" class="btn-detail" onclick="openProductModal('${escapeHtml(p.id)}')">
                <i class="fa-regular fa-eye"></i> Chi tiết
              </button>
              <button type="button" class="btn-ask-zalo" onclick="askViaZalo('${escapeHtml(p.id)}')">
                <i class="fa-solid fa-comment-dots"></i> Hỏi Zalo
              </button>
            </div>
          </article>
        `;
      });
    }

    html += `
      <section class="cate-section" id="cate-${escapeHtml(cate.id)}">
        <div class="cate-head">
          <div class="cate-title-wrap">
            <div class="cate-icon-box">${escapeHtml(cate.icon || '📦')}</div>
            <div>
              <h2>${escapeHtml(cate.name)}</h2>
              ${cate.desc ? `<p>${escapeHtml(cate.desc)}</p>` : ''}
            </div>
          </div>
          <span class="cate-count">${cateProducts.length} mặt hàng</span>
        </div>
        <div class="product-grid">
          ${cardsHtml}
        </div>
      </section>
    `;
  });

  root.innerHTML = html;

  if (emptyBox) {
    emptyBox.style.display = totalMatched === 0 && (kw || categories.length === 0) ? 'block' : 'none';
  }
}

/* ────────────────────────────────────────────────────────────
   4. XEM CHI TIẾT SẢN PHẨM & MỞ ZALO TRỰC TIẾP
   ──────────────────────────────────────────────────────────── */
function openProductModal(productId) {
  const p = storeData.products.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById('product-modal');
  const isInStock = p.status !== 'out-of-stock';

  document.getElementById('modal-img').src = p.img || 'giadung.png';
  document.getElementById('modal-brand').textContent = p.brand || 'Gia dụng gia đình';

  const statusEl = document.getElementById('modal-status');
  statusEl.textContent = isInStock ? '● Sẵn hàng tại cửa hàng' : '● Tạm hết hàng (Nhận đặt trước)';
  statusEl.className = 'm-status ' + (isInStock ? 'status-in' : 'status-out');

  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-price').textContent = p.price || 'Liên hệ báo giá';
  document.getElementById('modal-warranty-text').textContent = p.warranty || 'Bảo hành uy tín tại cửa hàng';
  document.getElementById('modal-desc').textContent = p.desc || 'Sản phẩm chất lượng cao phục vụ nhu cầu sinh hoạt gia đình. Liên hệ cửa hàng để được tư vấn cụ thể.';

  const zaloBtn = document.getElementById('modal-zalo-btn');
  zaloBtn.onclick = () => askViaZalo(p.id);

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function askViaZalo(productId) {
  const p = storeData.products.find(item => item.id === productId);
  const rawPhone = String((storeData.storeInfo && storeData.storeInfo.phone) || '0356709974').replace(/[^0-9]/g, '') || '0356709974';
  const zaloUrl = 'https://zalo.me/' + rawPhone;

  if (p && navigator.clipboard) {
    const msg = `Chào cửa hàng, tôi muốn hỏi thông tin sản phẩm: ${p.name} (Giá tham khảo: ${p.price})`;
    navigator.clipboard.writeText(msg).catch(() => {});
  }

  showToast('📋 Đã chép tên sản phẩm — đang mở Zalo...');
  /* Mở ngay lập tức trong sự kiện click để điện thoại không chặn popup */
  window.open(zaloUrl, '_blank', 'noopener');
}

/* ────────────────────────────────────────────────────────────
   5. TÌM KIẾM & SLIDESHOW
   ──────────────────────────────────────────────────────────── */
function initSearch() {
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  const resetBtn = document.getElementById('reset-filter-btn');
  const mbSearchBtn = document.getElementById('mb-focus-search');

  if (!input) return;

  input.addEventListener('input', () => {
    searchKeyword = input.value;
    if (clearBtn) clearBtn.style.display = searchKeyword ? 'inline-block' : 'none';
    renderCatalog();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      searchKeyword = '';
      clearBtn.style.display = 'none';
      renderCatalog();
      input.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      input.value = '';
      searchKeyword = '';
      selectedCategoryId = 'all';
      if (clearBtn) clearBtn.style.display = 'none';
      renderCategoryChips();
      renderCatalog();
    });
  }

  if (mbSearchBtn) {
    mbSearchBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => input.focus(), 300);
    });
  }
}

function initSlideshow() {
  const box = document.getElementById('slideshow');
  if (!box) return;
  const img = box.querySelector('img');
  const caption = box.querySelector('.slider-caption');
  if (!img) return;

  const slides = [
    { src: 'mayxaychao.jpg', text: 'Đồ gia dụng thiết yếu phục vụ căn bếp mọi nhà' },
    { src: 'gas shell.png', text: 'Giao Gas chính hãng tận bếp — Cân đủ ký, kiểm tra an toàn' },
    { src: 'tulanh.jpg', text: 'Điện lạnh & thiết bị nước chính hãng — Lắp đặt tận nơi' },
    { src: 'beptu.jpg', text: 'Bếp gas, bếp từ, nồi cơm điện bền đẹp giá gia đình' }
  ];

  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % slides.length;
    img.style.opacity = '0.2';
    setTimeout(() => {
      img.src = slides[idx].src;
      if (caption) caption.textContent = slides[idx].text;
      img.style.opacity = '1';
    }, 250);
  }, 4200);
}

function showToast(msg) {
  let toast = document.getElementById('toast-notify');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notify';
    toast.style.cssText = `
      position: fixed; bottom: 76px; left: 50%;
      transform: translateX(-50%) translateY(40px);
      background: #0a2342; color: #fff;
      padding: 11px 20px; border-radius: 12px;
      font-size: 13px; font-weight: 600;
      z-index: 99999; box-shadow: 0 8px 24px rgba(0,0,0,.25);
      opacity: 0; transition: .25s ease;
      max-width: 92vw; text-align: center; pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(40px)';
  }, 2800);
}

/* ────────────────────────────────────────────────────────────
   KHỞI ĐỘNG
   ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderStoreInfo();
  initCallFeedback();
  renderCategoryChips();
  initChipsScroll();
  renderCatalog();
  initSearch();
  initSlideshow();

  const modal = document.getElementById('product-modal');
  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeProductModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProductModal();
  });
});

/* Cửa bí mật mở nhanh admin.html (Khách hàng không thấy nút) */
(function initSecretAdminAccess() {
  // 1. Nhấp đúp (hoặc chạm 2 lần) vào dòng © 2026 ở cuối trang
  const footerBottom = document.querySelector('.footer-bottom');
  if (footerBottom) {
    footerBottom.style.cursor = 'pointer';
    footerBottom.addEventListener('dblclick', () => {
      window.location.href = 'admin.html';
    });
  }

  // 2. Hoặc nhấn giữ 1,5 giây vào Logo cửa hàng (dùng tốt trên cả điện thoại & chuột)
  const brandLogo = document.querySelector('.brand-wrap');
  if (brandLogo) {
    let holdTimer = null;
    let opened = false;

    const startHold = () => {
      opened = false;
      holdTimer = setTimeout(() => {
        opened = true;
        window.location.href = 'admin.html';
      }, 1500);
    };

    const cancelHold = () => clearTimeout(holdTimer);

    brandLogo.addEventListener('mousedown', startHold);
    brandLogo.addEventListener('touchstart', startHold, { passive: true });
    brandLogo.addEventListener('mouseup', cancelHold);
    brandLogo.addEventListener('mouseleave', cancelHold);
    brandLogo.addEventListener('touchend', cancelHold);
    brandLogo.addEventListener('click', e => {
      if (opened) e.preventDefault();
    });
  }
})();