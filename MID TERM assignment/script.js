
let cart = [];

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Add food to cart
document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

    });

});

// Update shopping cart
function updateCart() {

    if (!cartItems) return;

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-row">

                <span>
                    ${item.name} x ${item.quantity}
                </span>

                <span>
                    Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}

                    <button onclick="removeItem(${index})">
                        Remove
                    </button>
                </span>

            </div>
        `;

    });

    if (cartCount) {
        cartCount.textContent = count;
    }

    if (cartTotal) {
        cartTotal.textContent =
            "Rs. " + total.toLocaleString("en-PK");
    }

}

// Remove item from cart
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}

// WhatsApp checkout
const checkout = document.getElementById("checkout");

if (checkout) {

    checkout.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Please add food to your cart first!");
            return;
        }

        let total = 0;

        let message = "Hello Saffron & Co.! I want to order:\n\n";

        cart.forEach(item => {

            let subtotal = item.price * item.quantity;

            total += subtotal;

            message +=
                item.name + " x " + item.quantity +
                " = Rs. " + subtotal + "\n";

        });

        message += "\nTotal: Rs. " + total;

        // Replace with your actual WhatsApp number.
        let phone = "923001234567";

        let url =
            "https://wa.me/" + phone +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");

    });

}

// Contact form demo
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("form-status").textContent =
            "Thank you! Your message has been prepared.";

        contactForm.reset();

    });

}

updateCart();
