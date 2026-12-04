var filterButtons = document.querySelectorAll(".filter-btn");
var productCards = document.querySelectorAll(".product-item");


for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    var category = filterButtons[i].getAttribute("data-category");
    var shown = 0;

    for (let j = 0; j < productCards.length; j++) {
      if (category === "all" || productCards[j].getAttribute("data-category") === category) {
        productCards[j].classList.remove("d-none");
        shown++;
      } else {
        productCards[j].classList.add("d-none");
      }
    }
    document.getElementById("resultCount").textContent = "Showing " + shown + " of " + productCards.length + " cakes";

    for (let k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("active");
    }
    filterButtons[i].classList.add("active");
  });
}


var estimatorForm = document.getElementById("estimatorForm");
if (estimatorForm) {
  var cakeSelect = document.getElementById("cakeType");
  var sizeSelect = document.getElementById("cakeSize");
  var quantityInput = document.getElementById("quantity");
  var resultBox = document.getElementById("estimateResult");

  var cakeNames = { twoTier: "Two-Tier Cake", threeTier: "Three-Tier Cake (Customized)", singleTier: "Single-Tier Cake", tray: "Tray" };
  var sizeNames = {
    twoTier: ["4\" top / 6\" bottom", "5\" top / 8\" bottom", "6\" top / 9\" bottom", "7\" top / 10\" bottom (includes 1 dozen 3/4-size cupcakes)"],
    threeTier: ["5\" top / 7\" middle / 9\" bottom", "6\" top / 8\" middle / 10\" bottom"],
    singleTier: ["All sizes"],
    tray: ["All sizes"]
  };
  var sizePrices = { twoTier: [2280, 3180, 3680, 4180], threeTier: [5980, 6980], singleTier: [0], tray: [0] };

  function fillSizes() {
    var names = sizeNames[cakeSelect.value];
    sizeSelect.innerHTML = "";
    for (let i = 0; i < names.length; i++) {
      sizeSelect.innerHTML += '<option value="' + i + '">' + names[i] + '</option>';
    }
  }

  function calculate(event) {
    event.preventDefault();   
    var cake = cakeSelect.value;
    var size = sizeSelect.value;
    var price = sizePrices[cake][size];
    var quantity = Number(quantityInput.value);

    if (isNaN(quantity) || quantity < 1 || quantity > 50 || quantity % 1 !== 0) {
      quantityInput.classList.add("is-invalid");
      document.getElementById("quantityError").textContent = "Please enter a whole number from 1 to 50.";
      resultBox.innerHTML = '<p class="mb-0">Enter a valid quantity to see your estimate.</p>';
      return;
    }
    quantityInput.classList.remove("is-invalid");

    if (price === 0) {
      resultBox.innerHTML = '<p class="estimate-total">Contact us for quotation.</p>' +
        '<p class="mb-0">We do not have a fixed price for this option yet. <a href="contact.html">Ask us for a quote</a>.</p>';
    } else {
      var total = price * quantity;
      resultBox.innerHTML = '<p class="estimate-total">Estimated total: ₱' + total.toLocaleString("en-PH") + '</p>' +
        '<p class="mb-0">' + quantity + ' × ' + cakeNames[cake] + ', ' + sizeNames[cake][size] + ', at ₱' + price.toLocaleString("en-PH") + ' each.</p>';
    }
  }

  cakeSelect.addEventListener("change", fillSizes);
  estimatorForm.addEventListener("submit", calculate);
  fillSizes();
}
