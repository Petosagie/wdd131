/* ==========================================================================
   OsagieHomes Interactive Application Script
   Demonstrates: Objects, Arrays & Array Methods, DOM Manipulation, Events,
   Conditional Branching, Template Literals, and localStorage.
   ========================================================================== */

const properties = [
    // =========================================================================
    // ITEMS (Featured on Home Page)
    // =========================================================================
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
    },

    // =========================================================================
    // RENTALS (prop-104 to prop-109)
    // =========================================================================
    {
        id: "prop-104",
        title: "4 Bedroom Detached Duplex",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "GRA, Benin City",
        price: "₦3,500,000 / year",
        specs: "4 Beds • 5 Baths • 340 sqm • Gated Compound",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        description: "Well-maintained 4-bedroom detached duplex in a quiet GRA street in Benin City with ample parking, BQ, and steady security."
    },
    {
        id: "prop-105",
        title: "3 Bedroom Bungalow",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "New GRA, Port Harcourt",
        price: "₦4,200,000 / year",
        specs: "3 Beds • 3 Baths • 260 sqm • Borehole & Inverter",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
        description: "Comfortable 3-bedroom family bungalow in New GRA, Port Harcourt, featuring a spacious living room, dining area, and private yard."
    },
    {
        id: "prop-106",
        title: "5 Bedroom Terrace Residence",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "Maitama, Abuja",
        price: "₦14,500,000 / year",
        specs: "5 Beds • 6 Baths • 420 sqm • 24/7 Security",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        description: "Elegant 5-bedroom terrace home in Maitama, Abuja, designed with generous natural light, modern fittings, and a serene neighborhood."
    },
    {
        id: "prop-107",
        title: "3 Bedroom Semi-Detached House",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "Sapele Road, Benin City",
        price: "₦2,200,000 / year",
        specs: "3 Beds • 4 Baths • 230 sqm • Paved Access",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
        description: "Clean 3-bedroom semi-detached home along Sapele Road in Benin City with modern kitchen cabinets and easy access to main routes."
    },
    {
        id: "prop-108",
        title: "4 Bedroom Family Villa",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "Peter Odili Road, Port Harcourt",
        price: "₦5,800,000 / year",
        specs: "4 Beds • 5 Baths • 360 sqm • Standby Generator",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        description: "Spacious 4-bedroom villa off Peter Odili Road, Port Harcourt, offering large en-suite bedrooms, balcony space, and secure premises."
    },
    {
        id: "prop-109",
        title: "4 Bedroom Townhouse",
        listingType: "rent",
        category: "rentals",
        featuredSection: "none",
        location: "Wuse II, Abuja",
        price: "₦9,500,000 / year",
        specs: "4 Beds • 4 Baths • 310 sqm • Fitted Kitchen",
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
        description: "Contemporary 4-bedroom townhouse in Wuse II, Abuja, close to shopping centers, embassies, and major corporate corridors."
    },

    // =========================================================================
    // SALES (prop-204 to prop-210)
    // =========================================================================
    {
        id: "prop-204",
        title: "5 Bedroom Mansion",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Asokoro, Abuja",
        price: "₦420,000,000",
        specs: "5 Beds • 6 Baths • 680 sqm • FCDA R of O",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
        description: "Prestigious 5-bedroom detached mansion in Asokoro, Abuja, built with high-grade finishes, cinema room, and landscaped grounds."
    },
    {
        id: "prop-205",
        title: "4 Bedroom Duplex for Sale",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "GRA, Benin City",
        price: "₦85,000,000",
        specs: "4 Beds • 5 Baths • 390 sqm • Registered Survey",
        image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
        description: "Modern 4-bedroom duplex in Benin City GRA featuring spacious living areas, contemporary lighting, and a 1-bedroom boys' quarters."
    },
    {
        id: "prop-206",
        title: "4 Bedroom Waterfront House",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Old GRA, Port Harcourt",
        price: "₦165,000,000",
        specs: "4 Beds • 5 Baths • 460 sqm • Deed of Conveyance",
        image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80",
        description: "Executive 4-bedroom home in Old GRA, Port Harcourt, set in a tranquil, tree-lined enclave with strong long-term value."
    },
    {
        id: "prop-207",
        title: "3 Bedroom Terrace Duplex",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Gwarinpa, Abuja",
        price: "₦110,000,000",
        specs: "3 Beds • 4 Baths • 275 sqm • Estate Security",
        image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=800&q=80",
        description: "Well-finished 3-bedroom terrace duplex in a secure Gwarinpa estate in Abuja, ideal for families and residential investors."
    },
    {
        id: "prop-208",
        title: "5 Bedroom Executive Home",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Ugbowo, Benin City",
        price: "₦72,000,000",
        specs: "5 Beds • 5 Baths • 410 sqm • Fenced & Gated",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
        description: "Spacious 5-bedroom home in Ugbowo, Benin City, offering large rooms, ample parking space, and reliable neighborhood access."
    },
    {
        id: "prop-209",
        title: "4 Bedroom Semi-Detached Villa",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Trans Amadi, Port Harcourt",
        price: "₦125,000,000",
        specs: "4 Beds • 4 Baths • 350 sqm • Modern Finishes",
        image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=800&q=80",
        description: "Contemporary 4-bedroom semi-detached villa near Trans Amadi in Port Harcourt with private parking and clean title documentation."
    },
    {
        id: "prop-210",
        title: "6 Bedroom Luxury Residence",
        listingType: "sale",
        category: "sales",
        featuredSection: "none",
        location: "Katampe Extension, Abuja",
        price: "₦310,000,000",
        specs: "6 Beds • 7 Baths • 600 sqm • Panoramic Views",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        description: "Elevated 6-bedroom luxury home in Katampe Extension, Abuja, featuring expansive living spaces, rooftop terrace, and modern kitchen."
    },

    // =========================================================================
    // APARTMENTS (prop-301 to prop-308)
    // =========================================================================
    {
        id: "prop-301",
        title: "2 Bedroom Serviced Apartment",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "Wuse II, Abuja",
        price: "₦5,200,000 / year",
        specs: "2 Beds • 2 Baths • 145 sqm • Elevator & Gym",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
        description: "Stylish 2-bedroom apartment in Wuse II, Abuja, with open-plan living area, modern kitchen appliances, and dedicated parking."
    },
    {
        id: "prop-302",
        title: "3 Bedroom Luxury Flat",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "GRA Phase 2, Port Harcourt",
        price: "₦4,500,000 / year",
        specs: "3 Beds • 3 Baths • 195 sqm • Serviced Block",
        image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80",
        description: "Bright 3-bedroom apartment in GRA Phase 2, Port Harcourt, featuring en-suite bedrooms, private balcony, and 24-hour security."
    },
    {
        id: "prop-303",
        title: "2 Bedroom Executive Apartment",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "GRA, Benin City",
        price: "₦2,400,000 / year",
        specs: "2 Beds • 3 Baths • 130 sqm • Quiet Court",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
        description: "Neat 2-bedroom apartment in Benin City GRA offering a comfortable lounge, fitted wardrobes, and secure parking bay."
    },
    {
        id: "prop-304",
        title: "1 Bedroom Studio Apartment",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "Jabi, Abuja",
        price: "₦3,100,000 / year",
        specs: "1 Bed • 1 Bath • 72 sqm • Furnished",
        image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80",
        description: "Modern 1-bedroom studio apartment in Jabi, Abuja, convenient for young professionals and frequent travelers."
    },
    {
        id: "prop-305",
        title: "3 Bedroom Penthouse Apartment",
        listingType: "sale",
        category: "apartments",
        featuredSection: "none",
        location: "Maitama, Abuja",
        price: "₦210,000,000",
        specs: "3 Beds • 4 Baths • 290 sqm • Terrace View",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        description: "Upscale 3-bedroom penthouse apartment in Maitama, Abuja, featuring expansive living spaces, luxury finishes, and lift access."
    },
    {
        id: "prop-306",
        title: "2 Bedroom Modern Apartment",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "Rumuola, Port Harcourt",
        price: "₦2,900,000 / year",
        specs: "2 Beds • 2 Baths • 125 sqm • Gated Building",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
        description: "Well-appointed 2-bedroom apartment in Rumuola, Port Harcourt, with easy access to major roads, schools, and dining."
    },
    {
        id: "prop-307",
        title: "3 Bedroom Residential Flat",
        listingType: "sale",
        category: "apartments",
        featuredSection: "none",
        location: "Airport Road, Benin City",
        price: "₦58,000,000",
        specs: "3 Beds • 3 Baths • 185 sqm • Clean Title",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
        description: "Spacious 3-bedroom apartment near Airport Road in Benin City, suitable for owner-occupiers or rental portfolio income."
    },
    {
        id: "prop-308",
        title: "1 Bedroom Serviced Suite",
        listingType: "rent",
        category: "apartments",
        featuredSection: "none",
        location: "Garki II, Abuja",
        price: "₦3,400,000 / year",
        specs: "1 Bed • 1 Bath • 80 sqm • Backup Power",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
        description: "Quiet 1-bedroom apartment in Garki II, Abuja, with functional layout, modern bathroom fittings, and steady power supply."
    },

    // =========================================================================
    // OFFICES (prop-401 to prop-406)
    // =========================================================================
    {
        id: "prop-401",
        title: "Executive Corporate Office Suite",
        listingType: "rent",
        category: "offices",
        featuredSection: "none",
        location: "Wuse II, Abuja",
        price: "₦12,000,000 / year",
        specs: "260 sqm • Meeting Room • Reception • Parking",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
        description: "Ready-to-use corporate office suite in Wuse II, Abuja, featuring partitioned executive rooms, boardroom space, and visitor parking."
    },
    {
        id: "prop-402",
        title: "Aba Road Commercial Office Floor",
        listingType: "rent",
        category: "offices",
        featuredSection: "none",
        location: "Aba Road, Port Harcourt",
        price: "₦7,500,000 / year",
        specs: "320 sqm • Main Road Access • Restrooms",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
        description: "Prominent office space along Aba Road, Port Harcourt, ideal for consultancies, financial firms, and regional branches."
    },
    {
        id: "prop-403",
        title: "Sapele Road Business Office",
        listingType: "rent",
        category: "offices",
        featuredSection: "none",
        location: "Sapele Road, Benin City",
        price: "₦3,600,000 / year",
        specs: "190 sqm • 4 Offices • Dedicated Parking",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
        description: "Well-lit commercial office unit on Sapele Road, Benin City, offering a reception area, private offices, and easy client access."
    },
    {
        id: "prop-404",
        title: "Central Area Office Wing",
        listingType: "sale",
        category: "offices",
        featuredSection: "none",
        location: "Central Business District, Abuja",
        price: "₦195,000,000",
        specs: "380 sqm • Lift Access • 24/7 Security",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
        description: "Prime office wing in Abuja's Central Business District suited for corporate headquarters or long-term commercial leasing."
    },
    {
        id: "prop-405",
        title: "GRA Office Complex Suite",
        listingType: "rent",
        category: "offices",
        featuredSection: "none",
        location: "GRA Phase 1, Port Harcourt",
        price: "₦6,200,000 / year",
        specs: "210 sqm • Air-Conditioned • Standby Power",
        image: "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=800&q=80",
        description: "Professional office suite in GRA Phase 1, Port Harcourt, providing a calm environment for legal, tech, and advisory teams."
    },
    {
        id: "prop-406",
        title: "GRA Administrative Office Space",
        listingType: "sale",
        category: "offices",
        featuredSection: "none",
        location: "GRA, Benin City",
        price: "₦90,000,000",
        specs: "350 sqm • Conference Area • Ample Lot",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
        description: "Purpose-suited office property in Benin City GRA with generous parking, private offices, and strong commercial visibility."
    },

    // =========================================================================
    // COMMERCIAL PROPERTIES (prop-501 to prop-506)
    // =========================================================================
    {
        id: "prop-501",
        title: "Main Street Retail & Showroom",
        listingType: "rent",
        category: "commercial",
        featuredSection: "none",
        location: "Wuse Zone 4, Abuja",
        price: "₦10,500,000 / year",
        specs: "280 sqm • High Footfall • Display Frontage",
        image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
        description: "High-visibility commercial showroom and retail space in Wuse Zone 4, Abuja, ideal for consumer brands and hospitality retail."
    },
    {
        id: "prop-502",
        title: "Industrial & Commercial Warehouse",
        listingType: "rent",
        category: "commercial",
        featuredSection: "none",
        location: "Trans Amadi, Port Harcourt",
        price: "₦15,000,000 / year",
        specs: "950 sqm • High Ceiling • Truck Access",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
        description: "Large commercial warehouse in Trans Amadi, Port Harcourt, built for logistics, distribution, and light industrial storage."
    },
    {
        id: "prop-503",
        title: "Commercial Plaza Shops",
        listingType: "rent",
        category: "commercial",
        featuredSection: "none",
        location: "Akpaikpa / Benin-Auchi Road, Benin City",
        price: "₦2,500,000 / year",
        specs: "140 sqm • Corner Plot • Customer Parking",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
        description: "Accessible commercial retail bays in Benin City suited for supermarkets, pharmacies, clinics, or service outlets."
    },
    {
        id: "prop-504",
        title: "Commercial Corner Plot & Building",
        listingType: "sale",
        category: "commercial",
        featuredSection: "none",
        location: "Gudu District, Abuja",
        price: "₦280,000,000",
        specs: "640 sqm • Commercial Zoning • Title Verified",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80",
        description: "Commercial property in Gudu, Abuja, offering strong rental yield potential for retail, healthcare, or mixed business use."
    },
    {
        id: "prop-505",
        title: "Commercial Showroom & Store",
        listingType: "sale",
        category: "commercial",
        featuredSection: "none",
        location: "Rumuokoro, Port Harcourt",
        price: "₦145,000,000",
        specs: "420 sqm • Highway Frontage • Storage Bay",
        image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
        description: "Strategic commercial property near Rumuokoro in Port Harcourt with heavy daily traffic and dedicated loading area."
    },
    {
        id: "prop-506",
        title: "Mixed Commercial Complex",
        listingType: "sale",
        category: "commercial",
        featuredSection: "none",
        location: "Ring Road / Oredo, Benin City",
        price: "₦160,000,000",
        specs: "520 sqm • Multi-Unit • Central Location",
        image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80",
        description: "Prime commercial complex in central Benin City featuring multiple retail/office units with consistent tenant demand."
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

            if (!name || !email.includes("@") || !enquiryType || !message) {
                feedback.className = "form-feedback error";
                feedback.textContent = `Please enter your name, a valid email address, an enquiry purpose, and your enquiry message.`;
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
// Dynamically set the last modified date
const lastMod = document.getElementById("lastModified");
if (lastMod) {
    lastMod.textContent = `Last Modification: ${document.lastModified}`;
}

document.addEventListener("DOMContentLoaded", () => {
    initGlobalUI();
    setupCardInteractions();
    initHomePage();
    initCatalogPage();
    initForms();
});