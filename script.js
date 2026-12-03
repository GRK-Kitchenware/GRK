<script>

let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {

    let count = document.getElementById("cart-count");
    let items = document.getElementById("cart-items");
    let total = document.getElementById("cart-total");

    count.innerText = cart.length;

    items.innerHTML = "";

    let grandTotal = 0;

    cart.forEach(item => {

        grandTotal += item.price;

        items.innerHTML += `
            <li>${item.name} - ₹${item.price}</li>
        `;
    });

    total.innerText = grandTotal;
}

</script>
