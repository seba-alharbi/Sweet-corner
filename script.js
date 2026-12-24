let cart = JSON.parse(localStorage.getItem("sweetCart")) || [];

function saveCart() {
    localStorage.setItem("sweetCart", JSON.stringify(cart));
}

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    saveCart();
    alert("تمت إضافة المنتج إلى السلة بنجاح 💗");
}

function displayCart() {
    const items = document.getElementById("cart-items");
    const count = document.getElementById("count");
    const total = document.getElementById("total");

    if (!items || !count || !total) return;

    count.textContent = cart.length;

    if (cart.length === 0) {
        items.innerHTML = "سلتك فارغة حالياً";
        total.textContent = "0";
        return;
    }

    items.innerHTML = "";

    cart.forEach((product, index) => {
        items.innerHTML += `
            <div class="cart-item">
                <span>${product.name}</span>
                <span>${product.price} ريال</span>
                <button onclick="removeItem(${index})">حذف</button>
            </div>
        `;
    });

    total.textContent = cart.reduce(
        (sum, product) => sum + product.price, 0
    );
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function clearCart() {
    cart = [];
    saveCart();
    displayCart();
}

const clearButton = document.getElementById("clear-cart");

if (clearButton) {
    clearButton.addEventListener("click", clearCart);
}

displayCart();

// EmailJS
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "a9Ea9ZIPAxX1G7JDe"
    });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const button = document.getElementById("send-button");
        const message = document.getElementById("contact-message");

        button.disabled = true;
        button.textContent = "جاري الإرسال...";

        emailjs.sendForm(
            "service_0y4xkvn",
            "template_1mzv0ff",
            contactForm
        )
        .then(function() {
            message.textContent = "تم إرسال رسالتك بنجاح 💗";
            contactForm.reset();
        })
        .catch(function(error) {
            message.textContent = "خطأ: " +
                (error.text || error.message || "غير معروف");

            console.error("EmailJS Error:", error);
        })
        .finally(function() {
            button.disabled = false;
            button.textContent = "إرسال الرسالة";
        });
    });
}
