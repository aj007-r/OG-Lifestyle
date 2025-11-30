// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle && menuToggle.addEventListener('click', () => {
  const open = mobileMenu.getAttribute('aria-hidden') === 'false';
  mobileMenu.setAttribute('aria-hidden', open ? 'true' : 'false');
  mobileMenu.classList.toggle('open');
});

// Simple cart in-memory
const cart = [];
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const closeCart = document.getElementById('closeCart');
const clearCart = document.getElementById('clearCart');

function renderCart(){
  if(!cartItemsEl) return;
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach((p,i) => {
    total += Number(p.price);
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.marginBottom = '8px';
    row.innerHTML = `<div>${p.name}</div>
      <div>₹${p.price} <button data-index="${i}" class="remove-item" style="background:transparent;border:0;color:#9aa0a6;cursor:pointer">✕</button></div>`;
    cartItemsEl.appendChild(row);
  });
  cartTotalEl && (cartTotalEl.textContent = '₹' + total);
  cartCountEl && (cartCountEl.textContent = cart.length);
}

// attach add-cart
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = btn.dataset.price;
    cart.push({name, price});
    renderCart();
    cartModal && (cartModal.style.display = 'block');
  });
});

// cart open/close
cartBtn && cartBtn.addEventListener('click', () => {
  if(!cartModal) return;
  cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
});
closeCart && closeCart.addEventListener('click', () => cartModal && (cartModal.style.display = 'none'));
clearCart && clearCart.addEventListener('click', () => { cart.length = 0; renderCart(); });

// remove item
cartItemsEl && cartItemsEl.addEventListener('click', (e) => {
  if(e.target.classList.contains('remove-item')){
    const idx = e.target.dataset.index;
    cart.splice(idx,1);
    renderCart();
  }
});

// subscribe demo
const subscribeBtn = document.getElementById('subscribeBtn');
subscribeBtn && subscribeBtn.addEventListener('click', () => {
  const email = document.getElementById('emailInput').value.trim();
  if(!email) { alert('Please enter your email'); return; }
  alert('Thanks — ' + email + ' subscribed (demo)');
  document.getElementById('emailInput').value = '';
});
