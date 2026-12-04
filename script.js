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
</script>
<script>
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
function placeWebsiteOrder() {

    const customerName =
        document.getElementById('customerName').value;

    const customerPhone =
        document.getElementById('customerPhone').value;

    const customerAddress =
        document.getElementById('customerAddress').value;

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    if(customerName === "" ||
       customerPhone === "" ||
       customerAddress === ""){
        alert("Please fill all details.");
        return;
    }

    let orderSummary = "";

    cart.forEach(item => {
        orderSummary += `${item.name} - ₹${item.price}\n`;
    });

    let total = cart.reduce((sum, item) =>
        sum + Number(item.price), 0);

    alert(
        "Order Placed Successfully!\n\n" +
        "Customer: " + customerName +
        "\nPhone: " + customerPhone +
        "\nTotal: ₹" + total
    );

    cart = [];
    updateCart();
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
