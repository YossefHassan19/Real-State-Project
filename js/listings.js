const propertyList = document.getElementById("propertyList");
const searchForm = document.getElementById("propertySearch");
const searchMessage = document.getElementById("searchMessage");
const viewAll = document.getElementById("viewAll");
let listingMode = "all";
let savedProperties = new Set();

try {
  const saved = JSON.parse(localStorage.getItem("elitehomes-saved") || "[]");
  if (Array.isArray(saved)) savedProperties = new Set(saved);
} catch (error) {}

function formatPrice(price) {
  return "$" + price.toLocaleString("en-US");
}

function propertyCard(property) {
  const saved = savedProperties.has(property.id);
  const badgeClass = property.badge === "New Listing" ? "green-badge" :
    property.badge === "Price Drop" ? "amber-badge" : "";
  return `
    <div class="col-md-6 col-lg-4 property-column">
      <article class="property-card card h-100" data-property-id="${property.id}">
        <div class="property-image">
          <img src="${property.image}" alt="${property.name}" loading="lazy" />
          <span class="property-badge ${badgeClass}">${property.badge}</span>
          <button class="favorite ${saved ? "saved" : ""}" type="button" data-save="${property.id}" aria-label="Save ${property.name}" aria-pressed="${saved}">
            <i class="fas fa-heart"></i>
          </button>
          <span class="photo-count"><i class="fas fa-camera"></i> ${property.photos} ${property.photos === 1 ? "Photo" : "Photos"}</span>
        </div>
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <strong class="property-price">${formatPrice(property.price)}</strong>
            <small>Price per sq ft: $${Math.round(property.price / property.area)}</small>
          </div>
          <p class="property-specs">${property.beds} beds <span>•</span> ${property.baths} baths <span>•</span> ${property.area.toLocaleString("en-US")} sqft</p>
          <h3><button class="property-title" type="button" data-detail="${property.id}">${property.name}</button></h3>
          <p class="property-address">${property.address}</p>
          <div class="agent-row">
            <span><img src="./images/${property.avatar}" alt="" /> ${property.agent}</span>
            <button class="tour-button" type="button" data-tour="${property.id}">Schedule Tour</button>
          </div>
        </div>
      </article>
    </div>`;
}

function renderProperties(list) {
  propertyList.innerHTML = list.map(propertyCard).join("");
}

function searchProperties() {
  listingMode = "search";
  const location = document.getElementById("location").value.trim().toLowerCase().replace(/[,\s]+/g, " ");
  const type = document.getElementById("propertyType").value;
  const price = document.getElementById("priceRange").selectedIndex;
  const beds = parseInt(document.getElementById("bedrooms").value) || 0;
  const baths = parseInt(document.getElementById("bathrooms").value) || 0;
  const min = Number(document.getElementById("minArea").value);
  const max = Number(document.getElementById("maxArea").value) || Infinity;
  const ranges = [[0, Infinity], [0, 500000], [500000, 1000000], [1000000, 2000000], [2000000, Infinity]];
  const matches = properties.filter((property) => {
    const address = property.address.toLowerCase().replace(/[,\s]+/g, " ");
    return (!location || address.includes(location)) &&
      (type === "All Types" || property.type === type) &&
      property.price >= ranges[price][0] && property.price <= ranges[price][1] &&
      property.beds >= beds && property.baths >= baths &&
      property.area >= min && property.area <= max;
  });
  renderProperties(matches);
  searchMessage.hidden = false;
  searchMessage.textContent = matches.length ? matches.length + " matching properties found." : "No properties match your search. Try changing your filters.";
  viewAll.textContent = "View All Properties";
  document.getElementById("featured-properties").scrollIntoView();
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  searchProperties();
});

viewAll.addEventListener("click", function () {
  searchForm.reset();
  if (listingMode === "all") {
    listingMode = "featured";
    renderProperties(properties.slice(0, 3));
    searchMessage.textContent = "Showing the first 3 featured properties.";
    viewAll.innerHTML = 'View All Properties <i class="fas fa-arrow-right ms-2"></i>';
    document.getElementById("featured-properties").scrollIntoView();
  } else {
    listingMode = "all";
    renderProperties(properties);
    searchMessage.textContent = "Showing all " + properties.length + " properties.";
    viewAll.innerHTML = 'Show Featured Only <i class="fas fa-arrow-right ms-2"></i>';
  }
  searchMessage.hidden = false;
});

document.querySelectorAll(".mega-menu button[data-type]").forEach((button) => {
  button.addEventListener("click", function () {
    searchForm.reset();
    document.getElementById("propertyType").value = button.dataset.type;
    searchProperties();
  });
});

document.querySelectorAll("[data-city]").forEach((button) => {
  button.addEventListener("click", function () {
    searchForm.reset();
    document.getElementById("location").value = button.dataset.city;
    searchProperties();
  });
});

function openProperty(property, tour = false) {
  modalTitle.textContent = property.name;
  modalBody.innerHTML = `
    <img class="modal-property-image" src="${property.image}" alt="${property.name}" />
    <div class="property-detail-price">${formatPrice(property.price)}</div>
    <p class="property-detail-address"><i class="fas fa-map-marker-alt"></i> ${property.address}</p>
    <div class="detail-specs">
      <span><i class="fas fa-bed"></i> ${property.beds} beds</span>
      <span><i class="fas fa-bath"></i> ${property.baths} baths</span>
      <span><i class="fas fa-expand"></i> ${property.area.toLocaleString("en-US")} sqft</span>
    </div>
    <h3 class="detail-heading">Property Details</h3>
    <p>${property.description}</p>
    <h3 class="detail-heading">Features</h3>
    <ul class="detail-features">${property.features.map((feature) => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join("")}</ul>
    <div class="detail-agent"><img src="./images/${property.avatar}" alt="" /> <span>Agent <strong>${property.agent}</strong></span></div>`;
  modalAction.textContent = "Request a Tour";
  modalAction.onclick = function () {
    modal.hide();
    document.getElementById("service").value = "Buying a home";
    document.getElementById("message").value = "I would like to schedule a tour of " + property.name + ".";
    document.getElementById("contact-section").scrollIntoView();
  };
  if (tour) modalBody.insertAdjacentHTML("beforeend", "<p class='mt-3'>Select Request a Tour to prepare your inquiry.</p>");
  modal.show();
}

propertyList.addEventListener("click", function (event) {
  const card = event.target.closest(".property-card");
  if (!card) return;
  const property = properties.find((item) => item.id === Number(card.dataset.propertyId));
  const favorite = event.target.closest("[data-save]");
  if (favorite) {
    if (savedProperties.has(property.id)) savedProperties.delete(property.id);
    else savedProperties.add(property.id);
    const saved = savedProperties.has(property.id);
    favorite.classList.toggle("saved", saved);
    favorite.setAttribute("aria-pressed", saved);
    try { localStorage.setItem("elitehomes-saved", JSON.stringify([...savedProperties])); } catch (error) {}
    return;
  }
  openProperty(property, Boolean(event.target.closest("[data-tour]")));
});

renderProperties(properties);
