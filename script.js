// Change image funnction when user click on the image
function changeImage(color) {
  const mainImage = document.getElementById("mainImage");
  const colorSelected = document.getElementById("colorSelected");

  if (color === "white") {
    mainImage.src = "img/product-1.webp";
    colorSelected.innerText = "White";
  } else if (color === "sky") {
    mainImage.src = "img/product-2.webp";
    colorSelected.innerText = "Sky Blue";
  } else if (color === "black") {
    mainImage.src = "img/product-3.webp";
    colorSelected.innerText = "Black";
  }
}
// Change size funnction when user click on the size
function sizeSelection() {
  const sizeButtons = document.querySelectorAll(".size-option");
  const sizeSelected = document.getElementById("sizeSelected");

  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sizeButtons.forEach((b) => b.classList.remove("active-size"));
      btn.classList.add("active-size");
      sizeSelected.innerText = btn.innerText;
    });
  });
}

sizeSelection();

// when user click on buy
document.querySelector(".buy-btn").addEventListener("click", () => {
  const selectedSize = document.querySelector(".active-size");
  const colorSelected = document.getElementById("colorSelected").innerText;
  const qtyInput = document.querySelector(".quantity input");

  if (!selectedSize || !colorSelected) {
    alert("Please select size and color before buying!");
    return;
  }

  alert(
    `🎉 Thanks for buying!\n\nSize: ${selectedSize.innerText}\nColor: ${colorSelected}\nQuantity: ${qtyInput.value}`
  );

  // reset selections
  selectedSize.classList.remove("active-size");
  document.getElementById("colorSelected").innerText = "";
  qtyInput.value = 1;
  document.getElementById("sizeSelected").innerText = "";
});
