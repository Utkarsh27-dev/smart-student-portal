let cart =
JSON.parse(localStorage.getItem("cart")) || [];

/* ELEMENTS */

const cartItems =
document.getElementById("cartItems");

const cartCount =
document.getElementById("cartCount");

const totalPrice =
document.getElementById("totalPrice");

const cartSidebar =
document.getElementById("cartSidebar");

const searchInput =
document.getElementById("searchInput");

/* ADD TO CART */

function addToCart(name,price){

  cart.push({

    name,
    price

  });

  saveCart();

  updateCart();

  cartSidebar.classList.add("active");

}

/* UPDATE CART */

function updateCart(){

  cartItems.innerHTML = "";

  let total = 0;

  /* EMPTY */

  if(cart.length === 0){

    cartItems.innerHTML =

    "<p>Your cart is empty</p>";

  }

  /* ITEMS */

  cart.forEach((item,index)=>{

    total += item.price;

    const div =
    document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `

    <div>

      <h4>${item.name}</h4>

      <p>$${item.price}</p>

    </div>

    <button onclick="removeItem(${index})">

      ✕

    </button>

    `;

    cartItems.appendChild(div);

  });

  /* COUNT */

  cartCount.innerText =
  cart.length;

  /* TOTAL */

  totalPrice.innerText =
  total;

}

/* REMOVE ITEM */

function removeItem(index){

  cart.splice(index,1);

  saveCart();

  updateCart();

}

/* SAVE */

function saveCart(){

  localStorage.setItem(

    "cart",

    JSON.stringify(cart)

  );

}

/* TOGGLE CART */

function toggleCart(){

  cartSidebar.classList
  .toggle("active");

}

/* CHECKOUT */

function checkout(){

  alert(
    "Order Placed Successfully 🎉"
  );

  cart = [];

  saveCart();

  updateCart();

}

/* SEARCH */

/* SEARCH */

searchInput.addEventListener("keyup",()=>{

  const value =
  searchInput.value.toLowerCase();

  const cards =
  document.querySelectorAll(".product-card");

  cards.forEach(card=>{

    const title =
    card.querySelector("h2")
    .innerText
    .toLowerCase();

    const description =
    card.querySelector("p")
    .innerText
    .toLowerCase();

    const category =
    card.dataset.name
    .toLowerCase();

    /* MATCH */

    if(

      title.includes(value) ||

      description.includes(value) ||

      category.includes(value)

    ){

      card.style.display =
      "block";

    }

    else{

      card.style.display =
      "none";

    }

  });

});

/* INITIAL LOAD */

updateCart();