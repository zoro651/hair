// Demo products list
const products = [
  { name: "Face Moisturizer", type: "Face Care" },
  { name: "Sunscreen SPF 50", type: "Face Care" },
  { name: "Face Cleanser", type: "Face Care" },
  { name: "Hair Oil", type: "Hair Care" },
  { name: "Anti-Dandruff Shampoo", type: "Hair Care" },
  { name: "Hair Serum", type: "Hair Care" }
];

// Load products into products.html
const productList = document.getElementById("productList");

if (productList) {
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${p.name}</h3><p>${p.type}</p>`;
    productList.appendChild(div);
  });
}

// Login validation demo
function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  if (email === "" || pass === "") {
    msg.innerHTML = "❌ Please fill all fields.";
    msg.style.color = "red";
  } else {
    msg.innerHTML = "✅ Login Successful (Demo)";
    msg.style.color = "green";
  }
}