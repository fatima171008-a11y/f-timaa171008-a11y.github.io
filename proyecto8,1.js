const btnCart = document.querySelector('.container-cart-icon');
const containerCartProducts = document.querySelector('.container-cart-products');
const cartInfo = document.querySelector('.cart-product');
const rowProduct = document.querySelector('.row-product');
const productsList = document.querySelector('.container-items');
let allProducts = [];
let contadorProductos = document.getElementById('contador-productos');
let totalPagar = document.querySelector('.total-pagar');

btnCart.addEventListener('click', () => {
    containerCartProducts.classList.toggle('hidden-cart');
});

productsList.addEventListener('click', e => {
    if (e.target.classList.contains('btn-add-cart')) {
        const product = e.target.parentElement;
        const title = product.querySelector('h2').textContent;
        const price = product.querySelector('.price').textContent;

        const existingProduct = allProducts.find(item => item.title === title);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            const infoProduct = {
                quantity: 1,
                title: title,
                price: price
            };
            allProducts.push(infoProduct);
        }

        showHTML();
    }
});

rowProduct.addEventListener('click', e => {
    if (e.target.classList.contains('icon-close')) {
        const product = e.target.parentElement;
        const title = product.querySelector('.titulo-producto-carrito').textContent;

        allProducts = allProducts.filter(item => item.title !== title);

        showHTML();
    }
});

const showHTML = () => {
    rowProduct.innerHTML = '';

    let totalPrice = 0;

    allProducts.forEach(product => {
        const containerProduct = document.createElement('div');
        containerProduct.classList.add('cart-product');
        containerProduct.innerHTML = `
        <div class="info-cart-product">
            <span class="cantidad-producto-carrito">${product.quantity}</span>
            <p class="titulo-producto-carrito">${product.title}</p>
            <span class="precio-producto-carrito">${product.price}</span>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-close">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        `;
        rowProduct.append(containerProduct);

        totalPrice += parseFloat(product.price.replace('$', '')) * product.quantity;
    });

    // Actualizar contador y total
    contadorProductos.textContent = allProducts.length;
    totalPagar.textContent = `$${totalPrice.toFixed(2)}`;
};
var boton1 = document.getElementById("boto1");
var boton2 = document.getElementById("boto2");
boton1.addEventListener("click", function() {
  window.location.href = "tarjetas.html";
});
boton2.addEventListener("click", function() {
  window.location.href = "efectivo.html";
});