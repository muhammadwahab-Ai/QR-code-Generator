const display = document.querySelector("#display");
const btn = document.querySelector("#btn");
const QR = document.querySelector("#qrcode");
const qrIMG = document.querySelector("#qrImg");

btn.addEventListener("click", function () {
  if (display.value === "") {
    display.classList.add("error")
    alert("Enter Text or Url")
  }
  qrIMG.src =  "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + display.value;
  qrIMG.classList.add("qrcode");
});
