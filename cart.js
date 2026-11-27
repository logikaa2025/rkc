const buttons = document.querySelectorAll(
  '.home-logo, .company-logo, .work-logo, .cart-logo'
);

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const phone = document.getElementById('customerPhone');
  if (!phone) return;

  let prevDigits = '';

  phone.addEventListener('input', (e) => {
    let raw = e.target.value.replace(/\D/g, '');
    
    if (raw.startsWith('380')) raw = raw.slice(3);
    else if (raw.startsWith('38')) raw = raw.slice(2);
    else if (raw.startsWith('0')) raw = raw.slice(1);
    
    let digits = raw.slice(0, 9);

    if (e.inputType === 'deleteContentBackward' && digits === prevDigits) {
      digits = digits.slice(0, -1);
    }
    prevDigits = digits;

    let i = 0;
    e.target.value = '+38(0__)-___-__-__'.replace(/_/g, () => digits[i++] || '_');

    const nextPos = e.target.value.indexOf('_');
    if (nextPos !== -1) {
      e.target.setSelectionRange(nextPos, nextPos);
    }
  });
});



const cartBlock = document.querySelector('.cart-block');
let cart = JSON.parse(localStorage.getItem('rckCart')) || [];
const save = () => localStorage.setItem('rckCart', JSON.stringify(cart));



function renderCart() {
    if (cart.length === 0) {
        cartBlock.innerHTML = `
            <h2>Ваш кошик поки що порожній</h2>
            <p class="posylannya">Ви можете розпочати своє замовлення <a href="work.html">тут</a></p>
        `;
        return;
    }

    let total = 0;

    cartBlock.innerHTML = "<h2>ВАШЕ ЗАМОВЛЕННЯ</h2>";

    cart.forEach((item, index) => {
        total += item.price * item.count;

        cartBlock.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <h3>${item.title}</h3>
                <p>${item.price} грн</p>

                <button onclick="changeCount(${index}, -1)">−</button>

                <span>${item.count}</span>

                <button onclick="changeCount(${index}, 1)">+</button>

                <button onclick="removeItem(${index})">
                    Видалити
                </button>
            </div>
        `;
    });

    cartBlock.innerHTML += `
        <h2>Разом: ${total.toFixed(2)} грн</h2>
        <button class="order-submit-btn" onclick="checkout()">
            Оформити замовлення
        </button>
    `;
}

function changeCount(index, amount) {
    cart[index].count += amount;

    if (cart[index].count <= 0) {
        cart.splice(index, 1);
    }

    save();
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    save();
    renderCart();
}




function showModal(title, text, fieldToFocus = null) {
    const modal = document.getElementById("customAlert");
    document.getElementById("customAlertTitle").textContent = title;
    document.getElementById("customAlertText").textContent = text;
    modal.classList.add("open");

    const closeBtn = document.getElementById("customAlertBtn");
    closeBtn.onclick = () => {
        modal.classList.remove("open");
        if (fieldToFocus) fieldToFocus.focus();
    };
}

function checkout() {
    const fields = document.querySelectorAll('.koshyk-content input, .koshyk-content select');

    for (let field of fields) {
        let val = field.value.trim();

        if (!val || (field.id === "customerPhone" && val.includes("_"))) {
            showModal("Не всі дані заповнені", "Будь ласка, заповніть усі поля форми!", field);
            return;
        }
    }

    showModal("Замовлення прийнято!", "Дякуємо за замовлення! Наш менеджер зв'яжеться з вами найближчим часом.");

    cart = [];
    save();
    renderCart();
}


renderCart();