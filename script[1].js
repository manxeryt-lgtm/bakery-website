// Replace this with your WhatsApp number: country code + number, no + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const message = encodeURIComponent("Hi! I'd like to see your menu and place an order.");
const orderLink = document.getElementById("whatsapp");
orderLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
document.getElementById("year").textContent = new Date().getFullYear();
