
function addToCart(productName) {
    alert(productName + " added to cart!");
  }
  function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    if (!name || !email) {
      alert("Please fill out all fields.");
      return false;
    }
    alert("Message sent successfully!");
    return true;
  }
  
  function renderCart() {
    const cartTable = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");
    cartTable.innerHTML = "";
    let total = 0;
    
  
    cart.forEach((item, index) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
  
      cartTable.innerHTML += `
        <tr>
          <td>${item.name}</td>
          <td>₹${item.price}</td>
          <td>${item.quantity}</td>
          <td>₹${subtotal}</td>
          <td><button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button></td>
        </tr>
      `;
    });
  
    totalPriceEl.textContent = total;
  }
  function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
  }
  document.addEventListener("DOMContentLoaded", renderCart);
  

  function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    // Check if item already exists
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart!`);
    renderCart();
  }
document.addEventListener("DOMContentLoaded", function () {
  const checkoutButton = document.getElementById("checkoutBtn");

  if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
      const address = prompt("Please enter your delivery address:");

      if (address && address.trim() !== "") {
        alert("✅ Order placed successfully!\nYour items will be delivered to:\n" + address);
        localStorage.removeItem("cart"); // Clear cart
        renderCart(); // Refresh cart display
      } else {
        alert("⚠️ Address is required to place the order.");
      }
    });
  }
});

  