document.addEventListener("DOMContentLoaded", () => {
  // Обновление счетчика корзины
  async function updateCartCount() {
    try {
      const res = await fetch("/cart/count");
      const data = await res.json();
      const countSpan = document.getElementById("cart-count");
      if (countSpan) {
        countSpan.textContent = data.cartCount;
      }
    } catch (err) {
      console.error("Ошибка обновления счетчика:", err);
    }
  }

  // Добавление в корзину
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const productId = btn.dataset.id;
      try {
        const res = await fetch(`/cart/add/${productId}`, { method: "POST" });
        const data = await res.json();
        if (data.success) {
          updateCartCount();
          alert("Товар добавлен в корзину");
        }
      } catch (err) {
        console.error(err);
      }
    });
  });

  // Если мы на странице корзины
  if (window.location.pathname === "/cart") {
    // Удаление товара
    document.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const productId = btn.dataset.id;
        try {
          const res = await fetch(`/cart/remove/${productId}`, {
            method: "DELETE",
          });
          const data = await res.json();
          if (data.success) window.location.reload();
        } catch (err) {
          console.error(err);
        }
      });
    });

    // Увеличение количества
    document.querySelectorAll(".increase-qty").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const productId = btn.dataset.id;
        const quantitySpan = btn.parentElement.querySelector(".item-quantity");
        let newQty = parseInt(quantitySpan.textContent) + 1;
        try {
          const res = await fetch(`/cart/update/${productId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: newQty }),
          });
          const data = await res.json();
          if (data.success) window.location.reload();
        } catch (err) {
          console.error(err);
        }
      });
    });

    // Уменьшение количества
    document.querySelectorAll(".decrease-qty").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const productId = btn.dataset.id;
        const quantitySpan = btn.parentElement.querySelector(".item-quantity");
        let newQty = Math.max(1, parseInt(quantitySpan.textContent) - 1);
        try {
          const res = await fetch(`/cart/update/${productId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: newQty }),
          });
          const data = await res.json();
          if (data.success) window.location.reload();
        } catch (err) {
          console.error(err);
        }
      });
    });
  }

  updateCartCount();
});
