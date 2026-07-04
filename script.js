const menuItems = [
  {
    name: "Salade Méditerranéenne",
    category: "starter",
    price: 8,
    description: "Salade fraîche avec tomates, olives, feta et herbes.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Soupe à l’Oignon",
    category: "starter",
    price: 9,
    description: "Soupe française traditionnelle gratinée au fromage.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Poulet Provençal",
    category: "main",
    price: 18,
    description: "Poulet rôti aux herbes de Provence et légumes.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Pâtes aux Champignons",
    category: "main",
    price: 16,
    description: "Pâtes crémeuses avec champignons frais et parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Tarte au Citron",
    category: "dessert",
    price: 7,
    description: "Dessert frais au citron avec une pâte croustillante.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Fondant au Chocolat",
    category: "dessert",
    price: 8,
    description: "Gâteau chaud au chocolat avec cœur fondant.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Vin Rouge Maison",
    category: "drink",
    price: 6,
    description: "Verre de vin rouge sélectionné par notre chef.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Citronnade Fraîche",
    category: "drink",
    price: 5,
    description: "Boisson maison au citron, menthe et glaçons.",
    image: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?auto=format&fit=crop&w=800&q=80"
  }
];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const orderList = document.getElementById("orderList");
const totalPrice = document.getElementById("totalPrice");
const clearOrderBtn = document.getElementById("clearOrder");
const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");
const darkModeBtn = document.getElementById("darkModeBtn");

let order = JSON.parse(localStorage.getItem("order")) || [];

function displayMenu(category = "all") {
  menuGrid.innerHTML = "";

  const filteredItems =
    category === "all"
      ? menuItems
      : menuItems.filter(item => item.category === category);

  filteredItems.forEach(item => {
    const card = document.createElement("article");
    card.className = "menu-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card-content">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-card-bottom">
          <strong>${item.price} €</strong>
          <button>Ajouter</button>
        </div>
      </div>
    `;

    const addButton = card.querySelector("button");
    addButton.addEventListener("click", () => addToOrder(item));

    menuGrid.appendChild(card);
  });
}

function addToOrder(item) {
  order.push(item);
  saveOrder();
  displayOrder();
}

function displayOrder() {
  orderList.innerHTML = "";

  if (order.length === 0) {
    orderList.innerHTML = "<li>Votre commande est vide.</li>";
    totalPrice.textContent = "0";
    return;
  }

  order.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${item.name}</span>
      <strong>${item.price} €</strong>
    `;

    li.addEventListener("click", () => removeFromOrder(index));
    orderList.appendChild(li);
  });

  const total = order.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = total;
}

function removeFromOrder(index) {
  order.splice(index, 1);
  saveOrder();
  displayOrder();
}

function saveOrder() {
  localStorage.setItem("order", JSON.stringify(order));
}

clearOrderBtn.addEventListener("click", () => {
  order = [];
  saveOrder();
  displayOrder();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    displayMenu(category);
  });
});

reservationForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  if (!name || !email || !date || !time || !guests) {
    reservationMessage.textContent = "Veuillez remplir tous les champs.";
    reservationMessage.style.color = "red";
    return;
  }

  const reservation = {
    name,
    email,
    date,
    time,
    guests
  };

  localStorage.setItem("reservation", JSON.stringify(reservation));

  reservationMessage.textContent =
    `Merci ${name}, votre table pour ${guests} personne(s) est réservée le ${date} à ${time}.`;

  reservationMessage.style.color = "green";

  reservationForm.reset();
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark);

  darkModeBtn.textContent = isDark ? "☀️" : "🌙";
});

function loadDarkMode() {
  const isDark = localStorage.getItem("darkMode") === "true";

  if (isDark) {
    document.body.classList.add("dark-mode");
    darkModeBtn.textContent = "☀️";
  }
}

displayMenu();
displayOrder();
loadDarkMode();