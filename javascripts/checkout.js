// ===== CHECKOUT JS WITH PAYSTACK =====
// NOTE: Replace 'pk_test_xxxx' with your actual Paystack public key
const PAYSTACK_PUBLIC_KEY = "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

let deliveryFee = 2500;
let promoDiscount = 0;
let promoApplied = false;

const PROMO_CODES = {
  "LUXE10": 0.10,
  "SAVE20": 0.20,
  "FIRST15": 0.15,
  "VIP25": 0.25,
};

function initCheckout() {
  if (cart.length === 0) {
    document.getElementById("emptyCartState").style.display = "block";
    document.getElementById("checkoutFormSection").style.display = "none";
    document.querySelector(".order-summary").style.display = "none";
  } else {
    renderOrderSummary();
  }
}

function renderOrderSummary() {
  const itemsContainer = document.getElementById("summaryItems");
  const rowsContainer = document.getElementById("summaryRows");

  itemsContainer.innerHTML = cart.map(item => `
    <div class="summary-item">
      <div class="summary-item-emoji">${item.emoji}</div>
      <div class="summary-item-info">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-qty">Qty: ${item.qty}</div>
      </div>
      <div class="summary-item-price">${formatPrice(item.price * item.qty)}</div>
    </div>
  `).join("");

  updateOrderTotals();
}

function updateOrderTotals() {
  const subtotal = getCartTotal();
  const discount = Math.round(subtotal * promoDiscount);
  const total = subtotal - discount + deliveryFee;
  const rowsContainer = document.getElementById("summaryRows");

  rowsContainer.innerHTML = `
    <div class="summary-row"><span>Subtotal (${getCartCount()} items)</span><span>${formatPrice(subtotal)}</span></div>
    ${promoApplied ? `<div class="summary-row discount"><span>Promo Discount (${promoDiscount*100}%)</span><span>-${formatPrice(discount)}</span></div>` : ""}
    <div class="summary-row"><span>Delivery</span><span>${formatPrice(deliveryFee)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
  `;
}

function updateDelivery() {
  const selected = document.querySelector('input[name="delivery"]:checked').value;
  deliveryFee = selected === "standard" ? 2500 : selected === "express" ? 7500 : 15000;
  updateOrderTotals();
}

function applyPromo() {
  const code = document.getElementById("promoCode").value.trim().toUpperCase();
  const msgEl = document.getElementById("promoMsg");
  if (PROMO_CODES[code]) {
    promoDiscount = PROMO_CODES[code];
    promoApplied = true;
    msgEl.style.display = "block";
    msgEl.textContent = `✅ Promo code applied! ${PROMO_CODES[code] * 100}% discount.`;
    msgEl.style.color = "var(--success)";
    updateOrderTotals();
    showToast(`Promo code applied! ${PROMO_CODES[code] * 100}% off`, "success");
  } else {
    msgEl.style.display = "block";
    msgEl.textContent = "❌ Invalid promo code. Try LUXE10";
    msgEl.style.color = "var(--danger)";
    promoDiscount = 0;
    promoApplied = false;
    updateOrderTotals();
  }
}

function validateForm() {
  const required = ["firstName", "lastName", "email", "phone", "address", "city"];
  let valid = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.classList.add("error");
      el.addEventListener("input", () => el.classList.remove("error"), { once: true });
      valid = false;
    }
  });
  if (!valid) showToast("Please fill in all required fields", "error");
  return valid;
}

function initiatePayment() {
  if (!validateForm()) return;
  if (cart.length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }

  const email = document.getElementById("email").value;
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const subtotal = getCartTotal();
  const discount = Math.round(subtotal * promoDiscount);
  const total = (subtotal - discount + deliveryFee) * 100; // Paystack uses kobo

  const btn = document.getElementById("payBtn");
  btn.textContent = "Processing...";
  btn.disabled = true;

  // ===== PAYSTACK INTEGRATION =====
  const handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email: email,
    amount: total,
    currency: "NGN",
    ref: "LXM-" + Math.random().toString(36).substr(2, 9).toUpperCase() + "-" + Date.now(),
    metadata: {
      custom_fields: [
        { display_name: "Customer Name", variable_name: "customer_name", value: `${firstName} ${lastName}` },
        { display_name: "Phone", variable_name: "phone", value: document.getElementById("phone").value },
        { display_name: "Delivery Address", variable_name: "address", value: `${document.getElementById("address").value}, ${document.getElementById("city").value}` },
        { display_name: "Items Count", variable_name: "items_count", value: getCartCount() }
      ]
    },
    callback: function(response) {
      // Payment successful
      handlePaymentSuccess(response.reference);
    },
    onClose: function() {
      btn.textContent = "🔒 Pay with Paystack";
      btn.disabled = false;
      showToast("Payment cancelled. Try again.", "error");
    }
  });

  handler.openIframe();
}

function handlePaymentSuccess(ref) {
  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();

  // Mark step 3 & 4 done
  document.getElementById("step3").classList.add("active", "done");
  document.getElementById("step4").classList.add("active", "done");

  // Show success modal
  document.getElementById("orderRef").textContent = ref;
  const overlay = document.getElementById("successOverlay");
  overlay.style.display = "flex";

  // Confetti-like celebration
  createConfetti();
}

function createConfetti() {
  const colors = ["#e8c547", "#ff6b35", "#4caf50", "#2196f3", "#e91e63"];
  for (let i = 0; i < 60; i++) {
    const div = document.createElement("div");
    div.style.cssText = `
      position:fixed;
      top:-10px;
      left:${Math.random() * 100}vw;
      width:${Math.random() * 10 + 5}px;
      height:${Math.random() * 10 + 5}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? "50%" : "0"};
      z-index:9999;
      animation: confettiFall ${Math.random() * 2 + 1}s linear ${Math.random() * 1}s forwards;
      pointer-events:none;
    `;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3500);
  }
}

// Add confetti animation
const confettiStyle = document.createElement("style");
confettiStyle.textContent = `
  @keyframes confettiFall {
    from { transform: translateY(0) rotate(0deg); opacity: 1; }
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(confettiStyle);

function printReceipt() {
  window.print();
}

document.addEventListener("DOMContentLoaded", initCheckout);