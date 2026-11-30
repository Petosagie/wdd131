/* ==========================================================================
   OsagieHomes Interactive Application Script
   Demonstrates: Objects, Arrays & Array Methods, DOM Manipulation, Events,
   Conditional Branching, Template Literals, and localStorage.
   ========================================================================== */

const properties = [
    {
        id: "prop-101",
        title: "4 Bedroom Apartment",
        listingType: "rent",
        category: "apartments",
        featuredSection: "rentals",
        location: "Lekki Phase 1, Lagos",
        price: "₦6,500,000 / year",
        specs: "4 Beds • 4 Baths • 240 sqm • 24/7 Power",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
        description: "Spacious contemporary 4-bedroom serviced apartment featuring en-suite rooms, fitted kitchen, balcony views, and dedicated security."
    },
    {
        id: "prop-102",
        title: "Luxury Villa",
        listingType: "rent",
        category: "rentals",
        featuredSection: "rentals",
        location: "Banana Island, Ikoyi",
        price: "₦18,000,000 / year",
        specs: "5 Beds • 6 Baths • Private Pool • 550 sqm",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
        description: "Executive detached luxury villa with landscaped garden, swimming pool, smart home automation, and 4-car covered parking."
    },
    {
        id: "prop-103",
        title: "Modern Studio",
        listingType: "rent",
        category: "apartments",
        featuredSection: "rentals",
        location: "Victoria Island, Lagos",
        price: "₦2,800,000 / year",
        specs: "1 Studio • 1 Bath • 65 sqm • Furnished",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
        description: "Move-in ready furnished modern studio ideal for corporate professionals, walking distance to major business hubs."
    },
    {
        id: "prop-201",
        title: "3 Bedroom House",
        listingType: "sale",
        category: "sales",
        featuredSection: "sales",
        location: "Ikeja GRA, Lagos",
        price: "₦135,000,000",
        specs: "3 Beds • 4 Baths • 320 sqm • C of O Title",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
        description: "Newly built family residence in a gated estate with spacious living areas, modern POP ceilings, and verified Certificate of Occupancy."
    },
    {
        id: "prop-202",
        title: "Commercial Office",
        listingType: "sale",
        category: "offices",
        featuredSection: "sales",
        location: "Central Business District, Abuja",
        price: "₦240,000,000",
        specs: "Open Floor • 450 sqm • 12 Parking Bays",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        description: "Grade-A commercial office floor equipped with fiber-optic internet infrastructure, elevator access, and backup power generators."
    },
    {
        id: "prop-203",
        title: "Retail Space",
        listingType: "sale",
        category: "commercial",
        featuredSection: "sales",
        location: "Admiralty Way, Lekki",
        price: "₦95,000,000",
        specs: "Ground Floor • 180 sqm • High Foot Traffic",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
        description: "Prime road-facing commercial retail showroom with floor-to-ceiling glass frontage, storage room, and customer parking."
    }
];

function getSavedIds() {
    const stored = localStorage.getItem("osagiehomes_saved");
    return stored ? JSON.parse(stored) : [];
}

function toggleSavedProperty(propertyId) {
    const savedIds = getSavedIds();
    const exists = savedIds.includes(propertyId);
    let updatedIds = [];

    if (exists) {
        updatedIds = savedIds.filter((id) => id !== propertyId);
    } else {
        updatedIds = [...savedIds, propertyId];
    }

    localStorage.setItem("osagiehomes_saved", JSON.stringify(updatedIds));
    updateSavedCounter();
    return !exists;
}

function updateSavedCounter() {
    const counterEl = document.getElementById("saved-count");
    if (counterEl) {
        counterEl.textContent = `${getSavedIds().length}`;
    }
}

function createPropertyCardMarkup(property) {
    const savedIds = getSavedIds();
    const isSaved = savedIds.includes(property.id);
    const badgeClass = property.listingType === "sale" ? "badge sale" : "badge";
    const badgeLabel = property.listingType === "sale" ? "For Sale" : "For Rent";
    const heartSymbol = isSaved ? "★" : "☆";
    const savedClass = isSaved ? "save-btn saved" : "save-btn";

    return `
        <article class="property-card">
            <div class="card-media">
                <img src="${property.image}" alt="${property.title} in ${property.location}" loading="lazy" width="400" height="250">
                <span class="${badgeClass}">${badgeLabel}</span>
                <button type="button" class="${savedClass}" data-save-id="${property.id}" aria-label="Save ${property.title}">
                    ${heartSymbol}
                </button>
            </div>
            <div class="card-body">
                <h3 class="card-title">${property.title}</h3>
                <p class="card-location">${property.location}</p>
                <p class="card-price">${property.price}</p>
                <p class="card-specs">${property.specs}</p>
                <div class="card-actions">
                    <button type="button" class="btn btn-navy" data-view-id="${property.id}">View Details</button>
                    <a href="contact.html?property=${encodeURIComponent(property.title)}" class="btn btn-gold">Enquire</a>
                </div>
            </div>
        </article>
    `;
}

function renderPropertyList(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) {
        return;
    }

    if (list.length === 0) {
        container.innerHTML = `<p>No properties matched your selected filter. Try viewing all listings.</p>`;
        return;
    }

    container.innerHTML = list.map((item) => createPropertyCardMarkup(item)).join("");
}

function openPropertyModal(propertyId) {
    const modal = document.getElementById("property-modal");
    const modalContent = document.getElementById("modal-content");
    const selected = properties.find((prop) => prop.id === propertyId);

    if (!modal || !modalContent || !selected) {
        return;
    }

    modalContent.innerHTML = `
        <div class="modal-body">
            <div class="modal-header">
                <h3>${selected.title}</h3>
                <button type="button" class="close-modal" id="close-modal-btn" aria-label="Close modal">&times;</button>
            </div>
            <img src="${selected.image}" alt="${selected.title}" style="width:100%; height:240px; object-fit:cover; border-radius:6px; margin-bottom:1rem;">
            <p><strong>Location:</strong> ${selected.location}</p>
            <p><strong>Price:</strong> ${selected.price}</p>
            <p><strong>Specifications:</strong> ${selected.specs}</p>
            <p style="margin: 0.85rem 0 1.25rem;">${selected.description}</p>
            <a href="contact.html?property=${encodeURIComponent(selected.title)}" class="btn btn-gold btn-full">Book a Viewing</a>
        </div>
    `;

    modal.showModal();

    const closeBtn = document.getElementById("close-modal-btn");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => modal.close());
    }
}

function setupCardInteractions() {
    document.addEventListener("click", (event) => {
        const viewBtn = event.target.closest("[data-view-id]");
        const saveBtn = event.target.closest("[data-save-id]");

        if (viewBtn) {
            openPropertyModal(viewBtn.dataset.viewId);
        }

        if (saveBtn) {
            const propId = saveBtn.dataset.saveId;
            const nowSaved = toggleSavedProperty(propId);
            saveBtn.textContent = nowSaved ? "★" : "☆";
            saveBtn.classList.toggle("saved", nowSaved);
        }
    });
}

function initHomePage() {
    const rentals = properties.filter((item) => item.featuredSection === "rentals");
    const sales = properties.filter((item) => item.featuredSection === "sales");

    renderPropertyList("featured-rentals-grid", rentals);
    renderPropertyList("featured-sales-grid", sales);

    const searchForm = document.getElementById("quick-search-form");
    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const keyword = document.getElementById("search-keyword").value.trim().toLowerCase();
            const listing = document.getElementById("search-listing").value;

            const filtered = properties.filter((item) => {
                const matchesKeyword =
                    keyword === "" ||
                    item.title.toLowerCase().includes(keyword) ||
                    item.location.toLowerCase().includes(keyword);
                const matchesListing = listing === "all" || item.listingType === listing;
                return matchesKeyword && matchesListing;
            });

            renderPropertyList("featured-rentals-grid", filtered);
            const rentalsHeading = document.getElementById("featured-rentals-heading");
            if (rentalsHeading) {
                rentalsHeading.textContent = `Search Results (${filtered.length})`;
            }
        });
    }
}

function initCatalogPage() {
    const catalogGrid = document.getElementById("catalog-grid");
    if (!catalogGrid) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category") || "all";

    function applyCategoryFilter(filterKey) {
        let filtered = properties;

        if (filterKey === "rentals") {
            filtered = properties.filter((item) => item.listingType === "rent");
        } else if (filterKey === "sales") {
            filtered = properties.filter((item) => item.listingType === "sale");
        } else if (filterKey === "saved") {
            const savedIds = getSavedIds();
            filtered = properties.filter((item) => savedIds.includes(item.id));
        } else if (filterKey !== "all") {
            filtered = properties.filter((item) => item.category === filterKey);
        }

        renderPropertyList("catalog-grid", filtered);

        const tabButtons = document.querySelectorAll(".tab-btn");
        tabButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.filter === filterKey);
        });
    }

    applyCategoryFilter(initialCategory);

    document.querySelectorAll(".tab-btn").forEach((button) => {
        button.addEventListener("click", () => {
            applyCategoryFilter(button.dataset.filter);
        });
    });
}

function initForms() {
    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const fullName = document.getElementById("full-name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const role = document.getElementById("account-role").value;
            const password = document.getElementById("password").value;
            const feedback = document.getElementById("signup-feedback");

            if (!fullName || !email.includes("@") || !phone || !role || password.length < 8) {
                feedback.className = "form-feedback error";
                feedback.textContent = `Please complete all required fields and ensure your password has at least 8 characters.`;
                return;
            }

            const userProfile = { fullName, email, phone, role };
            localStorage.setItem("osagiehomes_user", JSON.stringify(userProfile));

            feedback.className = "form-feedback success";
            feedback.textContent = `Welcome to OsagieHomes, ${fullName}! Your ${role} account has been created.`;
            signupForm.reset();
        });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        const params = new URLSearchParams(window.location.search);
        const prefillProperty = params.get("property");
        if (prefillProperty) {
            const propertyInput = document.getElementById("property-interest");
            if (propertyInput) {
                propertyInput.value = `${prefillProperty}`;
            }
        }

        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const enquiryType = document.getElementById("enquiry-type").value;
            const message = document.getElementById("contact-message").value.trim();
            const feedback = document.getElementById("contact-feedback");

            if (!name || !email.includes("@") || !message) {
                feedback.className = "form-feedback error";
                feedback.textContent = `Please enter your name, a valid email address, and your enquiry message.`;
                return;
            }

            const existingEnquiries = JSON.parse(localStorage.getItem("osagiehomes_enquiries") || "[]");
            existingEnquiries.push({ name, email, enquiryType, message, date: new Date().toISOString() });
            localStorage.setItem("osagiehomes_enquiries", JSON.stringify(existingEnquiries));

            feedback.className = "form-feedback success";
            feedback.textContent = `Thank you, ${name}. Your ${enquiryType} request has been received by OsagieHomes.`;
            contactForm.reset();
        });
    }
}

function initGlobalUI() {
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = `${new Date().getFullYear()}`;
    }

    const menuToggle = document.getElementById("menu-toggle");
    const primaryNav = document.getElementById("primary-nav");

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("open");
            menuToggle.classList.toggle("open", isOpen);
            menuToggle.setAttribute("aria-expanded", `${isOpen}`);
        });

        primaryNav.querySelectorAll("a").forEach((navLink) => {
            navLink.addEventListener("click", () => {
                primaryNav.classList.remove("open");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", `false`);
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768 && primaryNav.classList.contains("open")) {
                primaryNav.classList.remove("open");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", `false`);
            }
        });
    }

    const savedUser = localStorage.getItem("osagiehomes_user");
    const welcomeBanner = document.getElementById("welcome-user-banner");
    if (savedUser && welcomeBanner) {
        const parsedUser = JSON.parse(savedUser);
        welcomeBanner.textContent = `Welcome back, ${parsedUser.fullName} (${parsedUser.role})`;
    }

    updateSavedCounter();
}

document.addEventListener("DOMContentLoaded", () => {
    initGlobalUI();
    setupCardInteractions();
    initHomePage();
    initCatalogPage();
    initForms();
});