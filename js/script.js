const destinations = [
  { id: 1, name: "Bali, Indonesia", type: "Relaxation", price: 699, img: "https://images.unsplash.com/photo-1508610048659-a06f5b0b9c7c?q=80&w=600" },
  { id: 2, name: "Kyoto, Japan", type: "Cultural", price: 1299, img: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=600" },
  { id: 3, name: "Swiss Alps, Switzerland", type: "Adventure", price: 1899, img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600" }
];

const grid = document.getElementById("cardsGrid");
const modal = document.getElementById("modalBackdrop");
const modalSub = document.getElementById("modalSub");
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

function renderCards(list) {
  grid.innerHTML = "";
  list.forEach(pkg => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${pkg.img}" alt="${pkg.name}">
      <div class="info">
        <h3>${pkg.name}</h3>
        <p>${pkg.type}</p>
        <p class="price">$${pkg.price}</p>
        <button class="btn" data-id="${pkg.id}">Book Now</button>
      </div>`;
    grid.appendChild(card);
  });

  grid.querySelectorAll("button[data-id]").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.id));
  });
}

renderCards(destinations);

// Search filter
document.getElementById("searchBtn").addEventListener("click", e => {
  e.preventDefault();
  const q = document.getElementById("query").value.toLowerCase();
  const type = document.getElementById("type").value;
  const filtered = destinations.filter(d =>
    (q ? d.name.toLowerCase().includes(q) : true) &&
    (type === "any" ? true : d.type === type)
  );
  renderCards(filtered);
});

// Modal controls
function openModal(id) {
  const pkg = destinations.find(d => d.id == id);
  document.getElementById("packageId").value = id;
  modalSub.textContent = `Booking: ${pkg.name} — $${pkg.price}`;
  modal.style.display = "grid";
}

function closeModal() {
  modal.style.display = "none";
}

document.getElementById("cancelBooking").addEventListener("click", closeModal);

// Booking confirmation
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Booking confirmed! (Demo)");
  closeModal();
});

// Contact button
document.getElementById("contactBtn").addEventListener("click", () => {
  window.location.href = "mailto:info@wanderlytravel.com";
});
