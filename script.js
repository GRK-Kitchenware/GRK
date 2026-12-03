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
    window.onload = function() {

        this.reset();
    });

};

    count.innerText = cart.length;

    items.innerHTML = "";

    let grandTotal = 0;

    cart.forEach(item => {

        grandTotal += item.price;

        items.innerHTML += `
            <li>${item.name} - ₹${item.price}</li>
        `;
    });
    let url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

window.open(url, "_blank");

    total.innerText = grandTotal;
}

</script>
document.getElementById("orderForm")
    .addEventListener("submit", function(e){

        e.preventDefault();

        alert(
        "Thank you! Your order has been received.\n\nWe will contact you shortly."
        );
