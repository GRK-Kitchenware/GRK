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
    updateCart();

    alert(name + " added to cart!");
}
</script>
<script>
function updateCart() {
    let total = 0;
    let cartHTML = "";
let whatsappNumber = "916360627530";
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

    let name = document.getElementById("customerName").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    if(name === "" || mobile === "" || address === ""){
        alert("Please fill all details.");
        return;
    }

    if(cart.length === 0){
        alert("Your cart is empty.");
        return;
    }

    let total = cart.reduce(
        (sum,item) => sum + item.price,
        0
    );

    alert(
        "Order Placed Successfully!\n\n" +
        "Customer: " + name +
        "\nTotal Amount: ₹" + total
    );

    cart = [];
    updateCart();

    document.getElementById("orderForm").reset();
}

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
