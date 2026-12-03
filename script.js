let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart").innerHTML =
        "🛒 Cart: " + cartCount;

    alert("Item Added To Cart");
}
function updateCart() {

    document.getElementById("cart-count").innerText = cart.length;

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price;

        cartItems.innerHTML += `
            <li>${item.name} - ₹${item.price}</li>
        `;
    });

    document.getElementById("cart-total").innerText = total;
}
window.open(
 `<a href="https://wa.me/...`
);
let url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

window.open(url, "_blank");
<img src="<a href='https://...'>
    <img src="https://6b0d53c0128ea790bfeac872.imgix.net/sandbox/pressure_cooker.jpg" alt="Pressure Cooker">
