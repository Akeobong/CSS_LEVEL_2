<script>
        const categories = document.querySelectorAll('.menu-category');
        const items = document.querySelectorAll('.menu-item');

        categories.forEach(category = {
            category.addEventListener('click', () => {
                const selectedCategory = category.getAttribute('data-category');
                items.forEach(item => {
                    if (item.getAttribute('data-category') === selectedCategory) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            })
        });
        <script>
        document.getElementById('reservation-form').addEventListener('submit', function(event) {
            event.preventDefault()}
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            document.getElementById('confirmation-message').innerText = `Thank you, ${name}. Your reservation for ${date} at ${time} has been confirmed.`;
            document.getElementById('confirmation').style.display = 'block';
        );
        </script>
        
        <script>
        document.getElementById('feedback-form').addEventListener('submit', function(event) {
            event.preventDefault()}
            document.getElementById('thank-you').style.display = 'block';
            this.style.display = 'none';
        );
    </script>
    <script>
        const searchBox = document.getElementById('search-box');
        const menuList = document.getElementById('menu-list');
        const menuItems = menuList.getElementsByTagName('li');

        searchBox.addEventListener('keyup', function() 
            const filter = searchBox.value.toLowerCase();{
            for (let i = 0; i < menuItems.length ; i++) 
                const item = menuItems[i];
                if (item.innerText.toLowerCase().includes(filter)) {
                    item.style.display = ''
                } else {
                    item.style.display = 'none'
                }
            
            
            
        });
    </script>
 </script>