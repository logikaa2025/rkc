document.querySelectorAll('.home-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

document.querySelectorAll('.company-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

document.querySelectorAll('.work-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});
 
document.querySelectorAll('.cart-logo').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

const buttons = document.querySelectorAll(
  '.home-logo, .company-logo, .work-logo, .cart-logo'
);

buttons.forEach(button => {
  button.addEventListener('click', () => {

    buttons.forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');

  });
});

document.addEventListener('DOMContentLoaded', () => {
  const inner = document.querySelector('#carouselMultiple .carousel-inner');
  if (!inner) return;

  const items = Array.from(inner.querySelectorAll('.carousel-item'));
  const count = 3;
  const step = 266;
  let index = count;
  let moving = false;

  items.slice(-count).reverse().forEach(el => inner.prepend(el.cloneNode(true)));
  items.slice(0, count).forEach(el => inner.append(el.cloneNode(true)));
  const all = Array.from(inner.querySelectorAll('.carousel-item'));

    function update(animate = true) {
    all.forEach((el, i) => {
      el.style.transition = animate ? '' : 'none';
      el.classList.toggle('active', i === index);
    });

    if (!animate) void inner.offsetWidth;

    const cardWidth = all[0].offsetWidth;
    const step = cardWidth + 16;
    const centerOffset = (inner.parentElement.offsetWidth / 2) - (cardWidth / 2);
    const translateX = centerOffset - (index * step);

    inner.style.transition = animate ? 'transform 0.45s ease' : 'none';
    inner.style.transform = `translateX(${translateX}px)`;
  }

  const move = (dir) => {
    if (moving) return;
    moving = true;
    index += dir;
    update(true);
  };

  document.querySelector('#nextBtn').onclick = () => move(1);
  document.querySelector('#prevBtn').onclick = () => move(-1);

  inner.addEventListener('transitionend', (e) => {
    if (e.target !== inner) return;
    if (index >= items.length + count) { index = count; update(false); }
    if (index < count) { index = items.length + count - 1; update(false); }
    moving = false;
  });

  window.addEventListener('resize', () => update(false));
  update(false);
});



document.addEventListener('DOMContentLoaded', () => {
  let cart = JSON.parse(localStorage.getItem('rckCart')) || [];
  let activeProduct = null;
  const save = () => localStorage.setItem('rckCart', JSON.stringify(cart));

  const modal = document.getElementById('productModal');
  const cartBlock = document.querySelector('.cart-block');

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (card && modal) {
      activeProduct = {
        id: card.dataset.id || card.querySelector('h3').innerText.trim(),
        title: card.querySelector('h3').innerText.trim(),
        desc: card.querySelector('p').innerText.trim(),
        priceText: card.querySelector('strong').innerText.trim(),
        price: parseFloat(card.dataset.price) || 0,
        img: card.querySelector('img').getAttribute('src')
      };

      document.getElementById('modalImg').src = activeProduct.img;
      document.getElementById('modalTitle').innerText = activeProduct.title;
      document.getElementById('modalDesc').innerText = activeProduct.desc;
      document.getElementById('modalPriceText').innerText = activeProduct.priceText;
      modal.classList.add('open');
    }

    if (modal && (e.target.id === 'closeModal' || e.target === modal)) {
      modal.classList.remove('open');
    }
  });

  const modalBtn = document.getElementById('modalAddBtn');
if (modalBtn) {
  modalBtn.onclick = () => {
    if (!activeProduct) return;
    const found = cart.find(el => el.id === activeProduct.id);
    if (found) found.count++;
    else cart.push({ ...activeProduct, count: 1 });

    save();
    modalBtn.innerText = 'Додано в кошик';
    modalBtn.classList.add('added');

    setTimeout(() => {
      modalBtn.innerText = 'Додати в кошик';
      modalBtn.classList.remove('added'); 
      modal.classList.remove('open');
    }, 700);
  };
}


  window.renderCart = () => {
    if (!cartBlock) return;
    if (!cart.length) {
      cartBlock.innerHTML = '<h2>Ваш кошик поки що порожній</h2><p class="posylannya">Ви можете розпочати своє замовлення <a href="/company.html">тут</a></p>';
      return;
    }

    const total = cart.reduce((sum, el) => sum + el.price * el.count, 0);
    cartBlock.innerHTML = `<h2>ВАШЕ ЗАМОВЛЕННЯ</h2>` + cart.map((el, i) => `
      <div class="cart-item">
        <div class="cart-item-info"><img src="${el.img}"><div><p class="cart-item-title">${el.title}</p><p class="cart-item-price">${el.price} грн × ${el.count}</p></div></div>
        <div class="cart-controls"><button onclick="chgQty(${i},-1)">-</button><span>${el.count}</span><button onclick="chgQty(${i},1)">+</button></div>
      </div>`).join('') + `<div class="cart-total">Разом: ${total.toFixed(2).replace(/\.00$/, '')} грн</div><button class="order-submit-btn" onclick="sendOrder(${total})">Оформити замовлення</button>`;
  };

  window.chgQty = (i, d) => { cart[i].count += d; if (cart[i].count <= 0) cart.splice(i, 1); save(); renderCart(); };
  window.sendOrder = (total) => {
    const name = document.getElementById('customerName')?.value.trim();
    const phone = document.getElementById('customerPhone')?.value.trim();
    if (!name || !phone || phone.includes('_')) return alert('Заповніть ім’я та телефон!');
    alert(`Дякуємо, ${name}! Замовлення на ${total.toFixed(2).replace(/\.00$/, '')} грн прийнято.`);
    cart = []; save(); renderCart();
  };

  renderCart();
});

const translateX = Math.round(centerOffset - (index * step));
