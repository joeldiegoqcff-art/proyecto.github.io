    const products = [
            {
                id: 1,
                name: "Taladro Inalámbrico",
                price: 360,
                image: "taladro.jpg"
            },
            {
                id: 2,
                name: "Juego de Destornilladores",
                price: 130,
                image: "destornillador.jpg"
            },
            {
                id: 3,
                name: "Sierra Circular",
                price: 1500,
                image: "sierra circular.jpg"
            },
            {
                id: 4,
                name: "Martillo de Carpintero",
                price: 100,
                image: "martillo-de-carpintero.jpg"
            },
            {
                id: 5,
                name: "Llave Inglesa Ajustable",
                price: 80,
                image: "llave.jpg"
            },
            {
                id: 6,
                name: "Caja de Herramientas",
                price: 150,
                image: "caja.jpg"
            }
        ];

        let cart = [];


        const productsGrid = document.getElementById('products-grid');
        const cartItems = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        const cartCount = document.querySelector('.cart-count');
        const subtotalElement = document.getElementById('subtotal');
        const shippingElement = document.getElementById('shipping');
        const totalElement = document.getElementById('total');

        function loadProducts() {
            productsGrid.innerHTML = '';
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">$${product.price.toFixed(2)}</p>
                        <button class="add-to-cart" data-id="${product.id}">Agregar al Carrito</button>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
            
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', addToCart);
            });
        }

        function addToCart(e) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            updateCart();
        }

        function updateCart() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;

            if (cart.length === 0) {
                cartItems.innerHTML = '<div class="empty-cart"><p>Tu carrito está vacío</p></div>';
                cartSummary.style.display = 'none';
            } else {
                cartItems.innerHTML = '';
                cartSummary.style.display = 'block';
                
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="item-info">
                            <img src="${item.image}" alt="${item.name}" class="item-image">
                            <div class="item-details">
                                <h4>${item.name}</h4>
                                <p>$${item.price.toFixed(2)}</p>
                            </div>
                        </div>
                        <div class="item-actions">
                            <div class="item-quantity">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            </div>
                            <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                            <button class="remove-item" data-id="${item.id}">🗑️</button>
                        </div>
                    `;
                    cartItems.appendChild(cartItem);
                });

                document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                    button.addEventListener('click', decreaseQuantity);
                });
                
                document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                    button.addEventListener('click', increaseQuantity);
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', removeFromCart);
                });

                const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
                const shipping = subtotal > 100 ? 0 : 9.99;
                const total = subtotal + shipping;
                
                subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
                shippingElement.textContent = `$${shipping.toFixed(2)}`;
                totalElement.textContent = `$${total.toFixed(2)}`;
            }
        }

        function decreaseQuantity(e) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                cart = cart.filter(item => item.id !== productId);
            }
            
            updateCart();
        }

        function increaseQuantity(e) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const item = cart.find(item => item.id === productId);
            
            item.quantity += 1;
            updateCart();
        }

        function removeFromCart(e) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        document.addEventListener('DOMContentLoaded', () => {
            loadProducts();
            updateCart();

            document.querySelector('.checkout-btn').addEventListener('click', () => {
                if (cart.length > 0) {
                    alert('¡Gracias por tu compra! Total: ' + totalElement.textContent);
                    cart = [];
                    updateCart();
                } else {
                    alert('Tu carrito está vacío');
                }
            });
        });