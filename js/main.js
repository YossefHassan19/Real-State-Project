const services = {
  buying: {
    title: "Home Buying Made Simple",
    description: "Our expert team guides you through every step of the home buying process, from initial search to closing day.",
    image: "buying.png",
    stat: "98%", statLabel: "Success Rate", button: "Start Your Search",
    items: [
      ["fa-search", "Property Search", "Access exclusive listings and get notified of new properties that match your criteria."],
      ["fa-calculator", "Financial Planning", "Get pre-approved for mortgages and understand your budget with our financial experts."],
      ["fa-handshake", "Negotiation Support", "Our skilled negotiators ensure you get the best possible deal on your dream home."]
    ]
  },
  selling: {
    title: "Maximize Your Home's Value",
    description: "Sell your property quickly and for the best price with our comprehensive marketing strategy and expert guidance.",
    image: "selling.png",
    stat: "21 Days", statLabel: "Avg. Time to Sell", button: "Get a Home Valuation",
    items: [
      ["fa-chart-line", "Market Analysis", "Get a comprehensive market analysis to price your home competitively."],
      ["fa-camera", "Professional Marketing", "High-quality photography, virtual tours, and multi-channel marketing campaigns."],
      ["fa-users", "Buyer Screening", "We pre-qualify buyers to ensure serious inquiries and smooth transactions."]
    ]
  },
  renting: {
    title: "Premium Rental Properties",
    description: "Find your perfect rental home with our extensive portfolio of quality properties and personalized service.",
    image: "renting.png",
    stat: "2,500+", statLabel: "Available Rentals", button: "Explore Rentals",
    items: [
      ["fa-map-marker-alt", "Prime Locations", "Access rentals in the most desirable neighborhoods and communities."],
      ["fa-check-circle", "Verified Properties", "All our rental properties are thoroughly inspected and verified for quality."],
      ["fa-headset", "24/7 Support", "Round-the-clock maintenance and tenant support services."]
    ]
  },
  investing: {
    title: "Real Estate Investment",
    description: "Build wealth through strategic real estate investments with our expert guidance and market insights.",
    image: "investing.png",
    stat: "18%", statLabel: "Avg. Annual ROI", button: "Explore Investments",
    items: [
      ["fa-chart-pie", "Portfolio Analysis", "Comprehensive analysis of investment opportunities and portfolio optimization."],
      ["fa-calculator", "ROI Projections", "Detailed return on investment calculations and market forecasting."],
      ["fa-building", "Property Management", "Full-service property management for a hands-off investment experience."]
    ]
  },
  commercial: {
    title: "Commercial Real Estate",
    description: "Expert commercial real estate services for businesses, investors, and developers.",
    image: "commercial.png",
    stat: "$500M+", statLabel: "Commercial Volume", button: "Contact Our Team",
    items: [
      ["fa-building", "Office Spaces", "Prime office locations for businesses of all sizes and industries."],
      ["fa-warehouse", "Industrial Properties", "Warehouses, manufacturing facilities, and distribution centers."],
      ["fa-store", "Retail Spaces", "High-traffic retail locations and shopping center opportunities."]
    ]
  }
};

const testimonials = [
  {
    name: "Jennifer & Mark Thompson", role: "Los Angeles Homeowners", detail: "Purchased $2.8M Family Estate", image: "avatar-1.jpg",
    quote: "EliteHomes made our home buying experience absolutely seamless. Sarah and her team went above and beyond to help us find the perfect family home in Los Angeles. Their market knowledge and negotiation skills saved us over $100,000 on our purchase. We couldn't be happier!"
  },
  {
    name: "David Rodriguez", role: "Real Estate Investor", detail: "$1.2M Investment Portfolio", image: "avatar-2.jpg",
    quote: "As first-time investors, we were nervous about entering the real estate market. The EliteHomes investment team provided incredible guidance and helped us build a portfolio that's already generating 18% annual returns. Their expertise is unmatched."
  },
  {
    name: "Amanda Chen", role: "Manhattan Seller", detail: "Sold $3.2M Penthouse", image: "avatar-5.jpg",
    quote: "Selling our Manhattan penthouse was stress-free thanks to EliteHomes. They marketed it beautifully, brought qualified buyers, and we sold for 15% above asking price in just 10 days. Their professional photography and staging made all the difference."
  },
  {
    name: "Michael Foster", role: "CEO, TechStart Inc.", detail: "15,000 sq ft Office Lease", image: "avatar-3.jpg",
    quote: "Our company needed to relocate to a larger office space quickly. EliteHomes' commercial team found us the perfect building in downtown Miami with flexible lease terms and great amenities. They handled everything professionally and efficiently."
  }
];

const questions = [
  ["How do I know if I'm ready to buy a home?", "You're ready to buy a home when you have stable income, a good credit score, a down payment saved, and you plan to stay in the area for at least 3–5 years. Our team can help assess your financial readiness and connect you with mortgage pre-approval services."],
  ["What's the best time of year to sell my home?", "Spring and early summer are traditionally popular times to sell. Market conditions, local factors, and your personal timeline are more important than the season. We can help you determine the best timing for your area."],
  ["How much should I offer on a house?", "Your offer should be based on comparable sales in the area, the home's condition, current market conditions, and your budget. Our team can prepare a comparative market analysis to help you make a competitive offer."],
  ["What are closing costs and who pays them?", "Closing costs can include loan origination, appraisal, title insurance, attorney fees, and taxes. Both buyers and sellers may have closing costs, which vary by location and can be negotiated."],
  ["Should I get a home inspection?", "A professional home inspection can identify potential issues before you buy. We recommend inspections for all property types and can connect you with qualified local inspectors."],
  ["How long does it take to buy or sell a home?", "For buyers, the process often takes 30–45 days from offer acceptance to closing. Finding the right home can take longer. Selling timelines vary by location, price, and market conditions."],
  ["What makes EliteHomes different from other real estate companies?", "We combine virtual tours, property matching, and market insights with personalized guidance from our real estate team."]
];

const serviceContent = document.getElementById("serviceContent");
const serviceTabs = document.querySelectorAll(".service-tab");

function showService(name) {
  const service = services[name];
  if (!service) return;
  serviceTabs.forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active);
  });
  serviceContent.innerHTML = `
    <div class="row g-5 align-items-center">
      <div class="col-lg-6">
        <h3 id="${name}">${service.title}</h3>
        <p class="service-intro">${service.description}</p>
        ${service.items.map((item) => `
          <div class="service-item">
            <i class="fas ${item[0]}"></i>
            <div><h4>${item[1]}</h4><p>${item[2]}</p></div>
          </div>`).join("")}
        <button class="btn purple-button service-action" type="button" data-service-name="${name}">${service.button}</button>
      </div>
      <div class="col-lg-6">
        <div class="service-image">
          <img src="./images/${service.image}" alt="${service.title}" />
          <div class="service-stat"><strong>${service.stat}</strong>${service.statLabel}</div>
        </div>
      </div>
    </div>`;
  serviceContent.querySelector(".service-action").addEventListener("click", function () {
    if (name === "buying" || name === "renting") {
      document.getElementById("hero-section").scrollIntoView();
      document.getElementById("location").focus({ preventScroll: true });
    } else {
      const values = { selling: "Selling a home", investing: "Investment opportunities", commercial: "Commercial real estate" };
      document.getElementById("service").value = values[name];
      document.getElementById("contact-section").scrollIntoView();
    }
  });
}

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => showService(tab.dataset.tab));
});
showService("buying");

let currentIndex = 0;
const dots = document.getElementById("testimonialDots");

function showTestimonial(index) {
  currentIndex = (index + testimonials.length) % testimonials.length;
  const client = testimonials[currentIndex];
  document.getElementById("testimonialContent").innerHTML = `
    <div class="d-flex align-items-center"><span class="stars">${'<i class="fas fa-star"></i>'.repeat(5)}</span><span>5.0 out of 5</span></div>
    <blockquote>“${client.quote}”</blockquote>
    <div class="client-row"><img src="./images/${client.image}" alt="" />
      <div><strong>${client.name}</strong><p>${client.role}</p><small>${client.detail}</small></div>
    </div>`;
  dots.querySelectorAll("button").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
    dot.setAttribute("aria-current", i === currentIndex ? "true" : "false");
  });
}

testimonials.forEach((client, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", "Show testimonial " + (index + 1));
  dot.addEventListener("click", () => showTestimonial(index));
  dots.appendChild(dot);
});
document.getElementById("prevTestimonial").addEventListener("click", () => showTestimonial(currentIndex - 1));
document.getElementById("nextTestimonial").addEventListener("click", () => showTestimonial(currentIndex + 1));
showTestimonial(0);

const faqList = document.getElementById("faqList");
questions.forEach((question, index) => {
  const number = index + 1;
  const item = document.createElement("div");
  item.className = "accordion-item";
  item.innerHTML = `
    <h3 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#answer${number}" aria-expanded="false" aria-controls="answer${number}">${question[0]}</button>
    </h3>
    <div id="answer${number}" class="accordion-collapse collapse" data-bs-parent="#faqList">
      <div class="accordion-body">${question[1]}</div>
    </div>`;
  faqList.appendChild(item);
});

const propertiesToggle = document.getElementById("propertiesToggle");
const propertiesMenu = document.getElementById("propertiesMenu");

function closePropertiesMenu() {
  propertiesMenu.hidden = true;
  propertiesToggle.setAttribute("aria-expanded", "false");
}

propertiesToggle.addEventListener("click", function () {
  propertiesMenu.hidden = !propertiesMenu.hidden;
  propertiesToggle.setAttribute("aria-expanded", !propertiesMenu.hidden);
});
document.addEventListener("click", function (event) {
  if (!event.target.closest(".properties-nav")) closePropertiesMenu();
  if (event.target.closest(".nav-list a, .mega-menu button")) {
    closePropertiesMenu();
    const nav = document.getElementById("mainNav");
    if (nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closePropertiesMenu();
});

const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("propertyModal"));
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalAction = document.getElementById("modalAction");

document.getElementById("startChat").addEventListener("click", function () {
  modalTitle.textContent = "EliteHomes Chat";
  modalBody.innerHTML = `
    <p>Local chat preview. Choose a question to get started.</p>
    <div class="d-flex flex-wrap gap-2">
      <button class="btn tour-button" type="button" data-question="buying">Buying a home</button>
      <button class="btn tour-button" type="button" data-question="selling">Selling a home</button>
      <button class="btn tour-button" type="button" data-question="contact">Contact the team</button>
    </div>
    <p id="chatReply" class="mt-3" role="status"></p>`;
  const replies = {
    buying: "Explore the search filters at the top of the page or select a property to request a tour.",
    selling: "Use the contact form and select Selling a home to prepare your inquiry.",
    contact: "The contact form is available below. You can also call or email using the contact details."
  };
  modalBody.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("chatReply").textContent = replies[button.dataset.question];
    });
  });
  modalAction.textContent = "Close";
  modalAction.onclick = () => modal.hide();
  modal.show();
});

document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent = "Your message is ready. This local demo does not send email.";
  status.hidden = false;
});

document.querySelectorAll(".social-links").forEach((group) => {
  const networks = [["fa-facebook-f", "Facebook"], ["fa-twitter", "Twitter"], ["fa-instagram", "Instagram"], ["fa-linkedin-in", "LinkedIn"]];
  networks.forEach((network) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", network[1]);
    button.innerHTML = `<i class="fab ${network[0]}"></i>`;
    button.addEventListener("click", function () {
      modalTitle.textContent = network[1];
      modalBody.textContent = "Social profiles are unavailable in this local demo.";
      modalAction.textContent = "Close";
      modalAction.onclick = () => modal.hide();
      modal.show();
    });
    group.appendChild(button);
  });
});

