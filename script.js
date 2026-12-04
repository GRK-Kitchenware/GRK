<script>
let cart = [
    {
        name: "Mixer Grinder",
        price: 2000,
        quantity: 1
    },
    {
        name: "Kitchen Tool Set",
        price: 459,
        quantity: 1
    }
     {
        name: "Glass Top Stove",
        price: 2,949,
        quantity: 1
    }
{
        name: "Gas Stove",
        price: 2,500,
        quantity: 1
    }
{
        name: "Pressure Cooker",
        price: 500,
        quantity: 1
    }
{
        name: "Non-Stick Pan",
        price: 650,
        quantity: 1
    }

];
</script>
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
    let total = 0;
    let cartHTML = "";

    cart.forEach(item => {
        total += Number(item.price) * Number(item.quantity);
total += parseFloat(item.price.toString().replace("₹", ""));
        cartHTML += `
            <div>
                ${item.name} - ₹${item.price} x ${item.quantity}
            </div>
        `;
    });

    document.getElementById("cartItems").innerHTML = cartHTML;
    document.getElementById("cartCount").textContent = cart.length;
    document.getElementById("cartTotal").textContent = `₹${total}`;
}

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
