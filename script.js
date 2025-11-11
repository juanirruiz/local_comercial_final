document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("promoForm");
  const totalSinDesc = document.getElementById("total-sin-desc");
  const descuentoEl = document.getElementById("descuento");
  const totalFinalEl = document.getElementById("total-final");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const precio = parseFloat(document.getElementById("producto").value);
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const promo = document.getElementById("promocion").value;

    if (!precio || !cantidad || !promo) {
      alert("Por favor, completá todos los campos.");
      return;
    }

    let total = precio * cantidad;
    let descuento = 0;

    switch (promo) {
      case "50segundo":
        if (cantidad >= 2) {
          const pares = Math.floor(cantidad / 2);
          descuento = pares * (precio * 0.5);
        }
        break;

      case "3x2":
        if (cantidad >= 3) {
          const grupos = Math.floor(cantidad / 3);
          descuento = grupos * precio;
        }
        break;

      case "10descuento":
        if (total > 30000) {
          descuento = total * 0.1;
        }
        break;

      default:
        descuento = 0;
    }

    const totalFinal = total - descuento;

    totalSinDesc.textContent = `Total sin descuento: $${total.toLocaleString()}`;
    descuentoEl.textContent = `Descuento: $${descuento.toLocaleString()}`;
    totalFinalEl.textContent = `Total final: $${totalFinal.toLocaleString()}`;
  });
});
