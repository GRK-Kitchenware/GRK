let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart").innerHTML =
        "🛒 Cart: " + cartCount;

    alert("Item Added To Cart");
}