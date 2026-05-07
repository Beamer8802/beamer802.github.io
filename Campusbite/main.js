let cart = []; // Initialize the cart array

function addToCart(item, price) {
    
    const existingItem = cart.find(cartItem => cartItem.name === item);

    if (existingItem) {
       
        existingItem.quantity++;
    } else {
       
        cart.push({ name: item, price: price, quantity: 1 });
    }

    updateCart(); 
}

function updateCart() {
    const cartList = document.getElementById("cartList");
    cartList.innerHTML = ""; // Clear the current cart display
    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = `${item.name} - ₦${item.price} x ${item.quantity} `;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => {
            cart.splice(index, 1); // Fix typo: cart.splice
            updateCart();
        };

        li.appendChild(removeBtn);
        cartList.appendChild(li);
    });

    // Update the total price
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.querySelector(".total").textContent = `Total: ₦${total}`;
}

// Event listener for the checkout form
document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("name").value;
    alert(`Thanks ${name}! Your order has been placed.`);

    cart = []; // Clear the cart
    updateCart();
    this.reset(); // Reset the form
});