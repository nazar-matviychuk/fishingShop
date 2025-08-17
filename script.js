// Баланс
function updateBalanceDisplay() {
  const balance = parseInt(localStorage.getItem('balance')) || 0;
  const balanceElement = document.getElementById('balance');
  if (balanceElement) balanceElement.textContent = balance;
}

function addCredits() {
  let amount = prompt("Скільки ₴ хочете взяти в кредит?");
  amount = parseInt(amount);
  if (!isNaN(amount) && amount > 0) {
    let balance = parseInt(localStorage.getItem('balance')) || 0;
    balance += amount;
    localStorage.setItem('balance', balance);
    updateBalanceDisplay();
  } else {
    alert("Введено некоректну суму!");
  }
}

// Корзина
function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);
  alert(`Товар "${product.name}" додано в корзину.`);
}

function displayCart() {
  const container = document.getElementById('cart-items');
  if (!container) return;

  const cart = getCart();
  container.innerHTML = '';

  if (cart.length === 0) {
    container.textContent = 'Корзина порожня';
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement('div');
    div.textContent = `${item.name} - ${item.price} ₴`;
    const btn = document.createElement('button');
    btn.textContent = 'Видалити';
    btn.onclick = () => {
      cart.splice(index, 1);
      saveCart(cart);
      displayCart();
    };
    div.appendChild(btn);
    container.appendChild(div);
  });
}

// Ініціалізація
window.addEventListener('DOMContentLoaded', () => {
  updateBalanceDisplay();
  displayCart();

  // Пошук кнопок "Додати" на сторінках товарів
  document.querySelectorAll('.product button').forEach(button => {
    button.addEventListener('click', e => {
      const productDiv = e.target.closest('.product');
      const [nameText, priceText] = productDiv.textContent.split(' - ');
      const name = nameText.trim();
      const price = parseInt(priceText);
      if (!isNaN(price)) {
        addToCart({ name, price });
      }
    });
  });
});

function calculateTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function handleCheckout() {
  const cart = getCart();
  if (cart.length === 0) {
    alert("Корзина порожня!");
    return;
  }

  const total = calculateTotal(cart);
  let balance = parseInt(localStorage.getItem('balance')) || 0;

  if (balance >= total) {
    balance -= total;
    localStorage.setItem('balance', balance);
    updateBalanceDisplay();
    saveCart([]);
    displayCart();
    alert(`Замовлення на суму ${total} ₴ оформлено успішно!`);
  } else {
    alert(`Недостатньо коштів. Потрібно ${total} ₴, у вас лише ${balance} ₴.`);
  }
}

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', function() {
    const card = this.closest('.product-card');
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);
    const image = card.dataset.image;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, image });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} додано в корзину!`);
  });
});

// Для сторінки корзини
if (document.getElementById('cart-items')) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let container = document.getElementById('cart-items');
  let total = 0;

  cart.forEach(item => {
    let card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Ціна: ${item.price} грн</p>
    `;
    container.appendChild(card);
    total += item.price;
  });

  document.getElementById('total-price').textContent = `Разом: ${total} грн`;
}
