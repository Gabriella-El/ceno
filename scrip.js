const priceInput = document.getElementById("price");
const amountInput = document.getElementById("amount");
const results = document.getElementById("results");
const countButton = document.getElementById("countButton");

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function fillProductOptions() {
  for (let price = 150000; price <= 350000; price += 5000) {
    const option = document.createElement("option");
    option.value = price;
    option.textContent = formatRupiah(price);
    priceInput.appendChild(option);
  }
}

function count() {
  const price = Number(priceInput.value) || 0;
  const amount = Number(amountInput.value) || 0;
  const total = price * amount;

  results.textContent = `Total: ${formatRupiah(total)}`;
}

fillProductOptions();
priceInput.addEventListener("change", count);
amountInput.addEventListener("input", count);
countButton.addEventListener("click", count);
count();
