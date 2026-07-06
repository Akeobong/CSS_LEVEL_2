// const categories = document.querySelectorAll('.menu-category');
// const items = document.querySelectorAll('.menu-item');

// categories.forEach(category => {
//     category.addEventListener('click', () => {
//         const selectedCategory = category.getAttribute('data-category');
//         items.forEach(item => {
//             if (item.getAttribute('data-category') === selectedCategory) {
//                 item.classList.add('active');
//             } else {
//                 item.classList.remove('active');
//             }
//         });
//     });
// });
        document.getElementById('reservation-form').addEventListener('submit', function(event) {
            event.preventDefault();
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            document.getElementById('confirmation-message').innerText = `Thank you, ${name}. Your reservation for ${date} at ${time} has been confirmed.`;
            document.getElementById('confirmation').style.display = 'block';
        });
        document.getElementById('feedback-form').addEventListener('submit', function(event) {
            event.preventDefault();
            document.getElementById('thank-you').style.display = 'block';
            this.style.display = 'none';
        });
        const searchBox = document.getElementById('search-box');
        const menuList = document.getElementById('menu-list');
        const menuItems = menuList.getElementsByTagName('li');

        searchBox.addEventListener('keyup', function() {
            const filter = searchBox.value.toLowerCase();
            for (let i = 0; i < menuItems.length; i++) {
                const item = menuItems[i];
                if (item.innerText.toLowerCase().includes(filter)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    
        
        function initMap() {
            const location = { lat: -25.344, lng: 131.036 };
            const map = new google.maps.Map(document.getElementById('map'), {
                zoom: 15,
                center: location
            });
            const marker = new google.maps.Marker({
                position: location,
                map: map
            });
        }

        let cart = [];

        function addToCart(item, price) {
            cart.push({ item, price });
            displayCart();
        }

        function displayCart() {
            let cartItems = document.getElementById('cart-items');
            let totalPrice = document.getElementById('total-price');
            cartItems.innerHTML = '';
            let total = 0;

            cart.forEach(cartItem => {
                cartItems.innerHTML += `<p>${cartItem.item} - $${cartItem.price.toFixed(2)}</p>`;
                total += cartItem.price;
            });

            totalPrice.innerHTML = `<p>Total: $${total.toFixed(2)}</p>`;
        }

        function checkout() {
            alert('Thank you for your order!');
            cart = [];
            displayCart();
        }

        
    <script async defer
        src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap">
    </script>
    

    function placeOrder(item, price) {
        document.getElementById('order-item').value = item;
        document.getElementById('order-price').value = price;
        document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' });
    }

    function submitOrder(event) {
        event.preventDefault();
        const item = document.getElementById('order-item').value;
        const price = document.getElementById('order-price').value;
        const name = document.getElementById('name').value;
        const address = document.getElementById('address').value;
        const phone = document.getElementById('phone').value;

        alert(`Receipt \nOrder placed successfully!\nItem: ${item}\nPrice: $${price}\nName: ${name}\nAddress: ${address}\nPhone: ${phone}`);
    }

