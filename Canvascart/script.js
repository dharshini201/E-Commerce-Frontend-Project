let cart = [];
let total = 0;

function addToCart(button) {

    let productCard = button.parentElement;

    let productName = productCard.querySelector("h3").innerText;

    let priceText = productCard.querySelector("p").innerText;
    let price = parseInt(priceText.replace("₹", ""));

    cart.push({
        name: productName,
        price: price
    });

    total = total + price;

    displayCart();

    alert(productName + " added to cart!");
}

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");
    let cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        let itemDiv = document.createElement("div");

        itemDiv.innerHTML = `
            <p>
                ${item.name} - ₹${item.price}

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </p>
        `;

        cartItems.appendChild(itemDiv);
    });

    cartCount.innerText = cart.length;
    cartTotal.innerText = total;

    document.getElementById("nav-cart-count").innerText = cart.length;
}

function removeFromCart(index) {

    total = total - cart[index].price;

    cart.splice(index, 1);

    displayCart();
}

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let review = document.getElementById("review").value;

    let successMessage = document.getElementById("successMessage");

    if (name === "" || email === "" || review === "") {

        successMessage.innerText = "Please fill all the fields.";

    } else {

        successMessage.innerText =
            "Thank you " + name + "! Your review has been submitted.";

        document.getElementById("contactForm").reset();
    }

});