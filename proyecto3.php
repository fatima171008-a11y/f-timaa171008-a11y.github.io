<!DOCTYPE html>
<html>
<head>
    <div class="lollal" class="amors">
    <title>Conciertos</title>
    </div>
    <link rel="stylesheet" type="text/css" href="proyecto3,1.css">
</head>
<body>
<header>
    <h1>Conciertos</h1>
    <div class="container-icon">
        <div class="container-cart-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-cart">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <div class="count-products">
            <span id="contador-productos">0</span>
          </div>
        </div>
        
          <div class="container-cart-products hidden-cart">
          <div class="row-product">
          <div class="cart-product">
                <div class="info-cart-product">
                    <span class="cantidad-producto-carrito">1</span>
                    <p class="titulo-producto-carrito"> Concierto x</p>
                    <span class="precio-producto-carrito">$32</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-close">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  
            </div>
          </div>
            
            <div class="cart-total">
                <h3>Total</h3>
                <span class="total-pagar">$200</span>
            </div>
            <div class="container-buttons">
             <button class="btn-checkout" id="boto1" >Pagar(Tarjeta)</button>
             <button class="btn-checkout" id="boto2" >Pagar(Efectivo)</button>
        </div>
          </div>

    </div>
    
</header>
<div class="container-items">
    <div class="item">
        <figure>
            <img src="/fotos%20nata/concierto1.jpg" alt="producto">
        </figure>
        <div class="info-productos">
            <h2>Concierto en CDMX</h2>
            <p class="price">$1032</p>
            <button class="btn-add-cart">Agregar al carrito</button>
        </div>
    </div> 
    <div class="item">
        <figure>
            <img src="/fotos%20nata/concierto2.png" alt="producto">
        </figure>
        <div class="info-productos">
            <h2>Concierto en Monterrey</h2>
            <p class="price">$2753</p>
            <button class="btn-add-cart">Agregar al carrito</button>
        </div>
    </div>
    <div class="item">
        <figure>
            <img src="/fotos%20nata/concierto3.png" alt="producto">
        </figure>
        <div class="info-productos">
            <h2>Concierto en chaneja</h2>
            <p class="price">$20</p>
            <button class="btn-add-cart">Agregar al carrito</button>
        </div>
    </div>
    <div class="item">
        <figure>
            <img src="/fotos%20nata/concierto4.png" alt="producto">
        </figure>
        <div class="info-productos">
            <h2>Concierto con tu mama</h2>
            <p class="price">$69</p>
            <button class="btn-add-cart">Agregar al carrito</button>
        </div>
    </div>
    <div class="item">
        <figure>
            <img src="/fotos%20nata/concierto5.png" alt="producto">
        </figure>
        <div class="info-productos">
            <h2>Concierto en Colima</h2>
            <p class="price">$32</p>
            <button class="btn-add-cart">Agregar al carrito</button>
        </div>
    </div>   
</div>





<script src="proyecto8,1.js"></script>
</body>
</html>
