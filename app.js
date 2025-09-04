const burg = document.querySelector(".wrap_field");
const pop = document.querySelector(".butPop");
const body = document.body;
const navBar = document.querySelector(".navbar").cloneNode(true);

burg.addEventListener("click", clickOn);

function clickOn(e) {
  e.preventDefault();
  pop.classList.toggle("open");
  burg.classList.toggle("active");
  body.classList.toggle("noscroll");

  if (!pop.querySelector(".navbar")) {
    pop.append(navBar);
  }
}

const links = Array.from(navBar.children);
links.forEach((link) => {
  link.addEventListener("click", closeClick);
});
function closeClick() {
  pop.classList.remove("open");
  burg.classList.remove("active");
  body.classList.remove("noscroll");
}

const cart = [];

function updateInf() {
  const carCount = document.querySelector(".counter_num");
  const itemContain = document.querySelector(".cart-block-header__items");
  const totalPrice = document.querySelector(".result_price");

  carCount.textContent = cart.length;
  itemContain.innerHTML = "";
  let total = 0;
  cart.forEach((item) => {
    const divEle = document.createElement("div");
    divEle.classList.add(".cart-block-header__item", ".item-cart-header");
    divEle.dataset.name = item.name;
    divEle.innerHTML = `
        <a href="${item.href}" class="item-cart-header__image">
        <img src="${item.image}" alt="img">
        </a>
        <a href="${item.href}" class="item-cart-header__link">
        <h3 class="title">${item.name}</h3>
        </a>
        <span class="item-cart-header__price">$${item.price}</span>
        <div class="item-cart-header__count">
        <button type="button" class="item-cart-header__btn btn-minus">-</button>
        <span class="item-cart-header__number">${item.quantity}</span>
        <button type="button" class="item-cart-header__btn btn-plus">+</button>
        </div>
        <br>
        <button type="button" class="item-cart-header__remove btn-remove">
        X
        </button>
        `;
    itemContain.appendChild(divEle);
    total += item.price * item.quantity;
  });

  totalPrice.textContent = `$${total.toFixed(2)}`;
}

document.querySelectorAll(".now").forEach((but) => {
  but.addEventListener("click", function () {
    const prodName = this.dataset.name;
    const prodPrice = parseFloat(this.dataset.price);
    const prodImage = this.dataset.image;
    const prodHref = this.dataset.href;

    const existing = cart.find((prod) => prod.name === prodName);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: prodName,
        price: prodPrice,
        image: prodImage,
        href: prodHref,
        quantity: 1,
      });
    }
    updateInf();
  })
});

document.querySelector('.cart-block-header__items').addEventListener('click', function(e) {
  const btn = e.target.closest('button');
  if (!btn) return;

  const itemContainer = btn.closest('.item-cart-header');
  const prodName = itemContainer?.dataset.name;
  if (!prodName) return;

  if(btn.classList.contains('btn-minus')) {
    decreaseQuantity(prodName);
  } else if (btn.classList.contains('btn-plus')) {
    increaseQuantity(prodName)
  } else if (btn.classList.contains('btn-remove')) {
    removeItem(prodName)
  }
});

function removeProd(name){
    const index=cart.findIndex(item=>item.name===name);
    if(index !== -1){
        cart.splice(index,1);
    }
    updateInf();
}
function increase(name){
    const itemPlus=cart.find(item=>item.name===name);
    if(itemPlus){
        itemPlus.quantity++;
    }
    updateInf();
}
function decrease(name){
    const itemMinus=cart.find(item=>item.name===name);
    if(itemMinus && itemMinus.quantity>1){
        itemMinus.quantity--;
    }
    updateInf();
}