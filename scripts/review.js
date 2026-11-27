const REVIEW_COUNT_KEY = "completedReviewsCount";

function populateProductSelect() {
    const selectElement = document.getElementById("productName");
    if (!selectElement || typeof products === "undefined") return;

    products.forEach((product) => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        selectElement.appendChild(option);
    });
}

function updateReviewCounterAndSummary() {
    const countElement = document.getElementById("reviewCount");
    if (!countElement) return;

    const params = new URLSearchParams(window.location.search);
    const currentCount = Number.parseInt(localStorage.getItem(REVIEW_COUNT_KEY) || "0", 10);
    const updatedCount = (Number.isNaN(currentCount) ? 0 : currentCount) + 1;

    localStorage.setItem(REVIEW_COUNT_KEY, String(updatedCount));
    countElement.textContent = String(updatedCount);

    const pluralElement = document.getElementById("reviewPlural");
    if (pluralElement) {
        pluralElement.textContent = updatedCount === 1 ? "review" : "reviews";
    }

    const summaryElement = document.getElementById("reviewSummary");
    if (!summaryElement) return;

    const productParam = params.get("productName") || "";
    const matchedProduct = typeof products !== "undefined"
        ? products.find((p) => p.id === productParam || p.name === productParam)
        : null;
    const productDisplay = matchedProduct
        ? `${matchedProduct.name} (${matchedProduct.id})`
        : productParam || "Not specified";

    const ratingValue = params.get("overallRating") || "Not specified";
    const installDate = params.get("installDate") || "Not specified";
    const selectedFeatures = params.getAll("features");
    const featuresDisplay = selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "None selected";
    const writtenReview = (params.get("writtenReview") || "").trim() || "No written review provided.";
    const userName = (params.get("userName") || "").trim() || "Anonymous";

    const summaryItems = [
        { label: "Product", value: productDisplay },
        { label: "Overall Rating", value: ratingValue !== "Not specified" ? `${ratingValue} / 5` : ratingValue },
        { label: "Date of Installation", value: installDate },
        { label: "Useful Features", value: featuresDisplay },
        { label: "Written Review", value: writtenReview },
        { label: "Reviewer Name", value: userName }
    ];

    summaryItems.forEach((item) => {
        const wrapper = document.createElement("div");
        wrapper.className = "review-summary-row";

        const dt = document.createElement("dt");
        dt.textContent = item.label;

        const dd = document.createElement("dd");
        dd.textContent = item.value;

        wrapper.append(dt, dd);
        summaryElement.appendChild(wrapper);
    });
}

function populateFooterDates() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const modifiedEl = document.getElementById("lastModified");
    if (modifiedEl && document.lastModified) {
        modifiedEl.textContent = `Last Modified: ${document.lastModified}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    populateProductSelect();
    updateReviewCounterAndSummary();
    populateFooterDates();
});