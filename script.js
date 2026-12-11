// WE ARE LEGENDS - SEARCH AND FILTER

const searchInput = document.getElementById("placeSearch");
const noResults = document.getElementById("noResults");

const filterButtons = document.querySelectorAll(".filter-btn");
const placesSection = document.getElementById("places");
const foodSection = document.getElementById("food");

let activeFilter = "all";

function filterPlaces() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    // Get sightseeing and wildlife categories
    const placeCategories = placesSection.querySelectorAll(".category");

    placeCategories.forEach(category => {
        const heading = category.querySelector("h3");
        const categoryName = heading
            ? heading.textContent.toLowerCase()
            : "";

        const isSightseeing = categoryName.includes("sightseeing");
        const isWildlife = categoryName.includes("wildlife");

        let showCategory =
            activeFilter === "all" ||
            (activeFilter === "sightseeing" && isSightseeing) ||
            (activeFilter === "wildlife" && isWildlife);

        const places = category.querySelectorAll(".place");
        let categoryHasResults = false;

        places.forEach(place => {
            const matchesSearch =
                place.textContent.toLowerCase().includes(searchText);

            const showPlace = showCategory && matchesSearch;

            place.style.display = showPlace ? "" : "none";

            if (showPlace) {
                categoryHasResults = true;
                visibleCount++;
            }
        });

        category.style.display =
            categoryHasResults ? "" : "none";
    });

    // Handle the separate Food section
    const showFood = activeFilter === "all" || activeFilter === "food";

    foodSection.style.display = showFood ? "" : "none";

    const foodPlaces = foodSection.querySelectorAll(".place");
    let foodHasResults = false;

    foodPlaces.forEach(place => {
        const matchesSearch =
            place.textContent.toLowerCase().includes(searchText);

        const showPlace = showFood && matchesSearch;

        place.style.display = showPlace ? "" : "none";

        if (showPlace) {
            foodHasResults = true;
            visibleCount++;
        }
    });

    foodSection.querySelector(".category").style.display =
        foodHasResults ? "" : "none";

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}

// Search as the user types
searchInput.addEventListener("input", filterPlaces);

// Filter buttons
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        activeFilter = this.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        filterPlaces();
    });
});

// Show everything when the page loads
filterPlaces();

/* ==========================================
WE ARE LEGENDS - CLICKABLE DESTINATION CARDS
========================================== */

// Longer descriptions for each destination

const destinationDescriptions = {
    "big ben": "Discover one of London's most recognisable landmarks. Located beside the Houses of Parliament, the famous clock tower is a must-see for visitors exploring the historic heart of the city. Enjoy the surrounding architecture and take in the atmosphere of Westminster.",

    "london eye": "Experience spectacular views across the London skyline from this famous observation wheel on the South Bank. From above, visitors can enjoy views of landmarks including Big Ben, the River Thames and the city's historic buildings. It is a memorable experience for visitors of all ages.",

    "london bridge": "Explore one of London's best-known river crossings and enjoy the surrounding riverside scenery. The area offers excellent opportunities for photographs and is within reach of several famous attractions, historic streets and places to eat.",

    "london zoo": "Visit one of the world's oldest scientific zoos, located in the beautiful surroundings of Regent's Park. Discover a wide variety of animal species, learn about wildlife conservation and enjoy an educational day out for the whole family.",

    "hyde park": "Escape the busy streets of central London in one of the city's most famous green spaces. Hyde Park offers peaceful walking routes, open lawns, beautiful scenery and opportunities to enjoy outdoor activities throughout the year.",

    "kew gardens": "Explore a world-famous botanical garden filled with extraordinary plant collections, glasshouses and landscaped gardens. Kew Gardens is an ideal destination for nature lovers, photography enthusiasts and anyone looking for a peaceful day outdoors.",

    "borough market": "Discover one of London's most celebrated food markets, offering an exciting variety of international dishes, fresh produce and independent food traders. It is a fantastic place to explore new flavours and experience London's diverse food culture.",

    "chinatown": "Experience the lively atmosphere of London's Chinatown, known for its traditional Chinese restaurants, bakeries and food shops. Explore the colourful streets and discover a wide range of authentic Asian cuisine in the heart of the West End.",

    "camden market": "Explore the vibrant atmosphere of Camden Market, famous for its independent traders, street food, alternative fashion and creative culture. Wander through its lively market streets and discover something different around every corner."
};


// Create the pop-up window

const destinationModal = document.createElement("div");

destinationModal.className = "destination-modal";

destinationModal.innerHTML = `
<div class="modal-content">

<button class="modal-close" aria-label="Close">
&times;
</button>

<img class="modal-image" src="" alt="">

<div class="modal-text">
<h2 class="modal-title"></h2>
<p class="modal-description"></p>
</div>

</div>
`;

document.body.appendChild(destinationModal);


// Open a destination when its card is clicked

document.addEventListener("click", function (event) {

    const card = event.target.closest(".place");

    if (!card) return;

    const image = card.querySelector("img");
    const heading = card.querySelector("h4");
    const title = heading ? heading.textContent.trim() : "";

    if (!image || !heading) return;

    const descriptionKey = title.toLowerCase();

    const existingDescription =
        card.querySelector("p")?.textContent.trim() || "";

    const longerDescription =
        destinationDescriptions[descriptionKey] ||
        existingDescription;

    destinationModal.querySelector(".modal-image").src =
        image.src;

    destinationModal.querySelector(".modal-image").alt =
        image.alt || title;

    destinationModal.querySelector(".modal-title").textContent =
        title;

    destinationModal.querySelector(".modal-description").textContent =
        longerDescription;

    destinationModal.classList.add("show");

    document.body.classList.add("modal-open");

});


// Close button

destinationModal.querySelector(".modal-close")
    .addEventListener("click", closeDestinationModal);


// Close when clicking outside the pop-up

destinationModal.addEventListener("click", function (event) {

    if (event.target === destinationModal) {
        closeDestinationModal();
    }

});


// Close with Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeDestinationModal();
    }

});


// Closing function

function closeDestinationModal() {

    destinationModal.classList.remove("show");

    document.body.classList.remove("modal-open");

}

