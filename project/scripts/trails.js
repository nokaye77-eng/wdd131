const trails = [
    {
        id: 1,
        name: "The Traditional Coffee Ceremony",
        category: "ceremony",
        image: "images/ceremony.webp",
        alt: "A traditional Ethiopian coffee ceremony",
        description: "Beans are roasted, ground and brewed in a clay pot called a jebena, then served in three rounds: abol, tona and baraka."
    },
    {
        id: 2,
        name: "Ceremony at Home",
        category: "ceremony",
        image: "images/ceremony.webp",
        alt: "A traditional Ethiopian coffee ceremony",
        description: "Many families hold a ceremony every day. Guests are welcomed with the smell of fresh roasted beans and popcorn."
    },
    {
        id: 3,
        name: "Tomoca Coffee",
        category: "cafe",
        image: "images/cafe.webp",
        alt: "A cafe in Addis Ababa",
        description: "One of the oldest coffee houses in Addis Ababa, known for strong espresso and freshly roasted beans to take home."
    },
    {
        id: 4,
        name: "Kaldi's Coffee",
        category: "cafe",
        image: "images/cafe.webp",
        alt: "A cafe in Addis Ababa",
        description: "A popular Ethiopian cafe chain named after Kaldi, the goat herder in the famous legend of how coffee was discovered."
    },
    {
        id: 5,
        name: "Yirgacheffe",
        category: "region",
        image: "images/beans.webp",
        alt: "Coffee beans from Ethiopia",
        description: "A southern region famous for light, floral coffees with notes of citrus and tea."
    },
    {
        id: 6,
        name: "Sidama",
        category: "region",
        image: "images/beans.webp",
        alt: "Coffee beans from Ethiopia",
        description: "A highland region producing balanced coffees with fruity and sweet flavors."
    },
    {
        id: 7,
        name: "Harar",
        category: "region",
        image: "images/beans.webp",
        alt: "Coffee beans from Ethiopia",
        description: "An old walled city in the east. Its dry-processed beans are known for a rich, wine-like taste."
    }
];

const filterSelect = document.querySelector("#category-filter");
const trailGrid = document.querySelector("#trail-grid");
const trailCount = document.querySelector("#trail-count");
const favoritesList = document.querySelector("#favorites-list");

function getFavorites() {
    const stored = localStorage.getItem("coffeeFavorites");
    return stored ? JSON.parse(stored) : [];
}

function saveFavorites(favorites) {
    localStorage.setItem("coffeeFavorites", JSON.stringify(favorites));
}

function trailCardTemplate(trail, favorites) {
    const isSaved = favorites.includes(trail.id);
    const buttonText = isSaved ? "Remove from favorites" : "Save to favorites";

    return `
        <article class="card">
            <img src="${trail.image}" alt="${trail.alt}" width="600" height="400" loading="lazy">
            <h3>${trail.name}</h3>
            <p>${trail.description}</p>
            <button type="button" class="favorite-button" data-id="${trail.id}" aria-pressed="${isSaved}">${buttonText}</button>
        </article>
    `;
}

function renderTrails() {
    const selected = filterSelect.value;
    const favorites = getFavorites();

    const visibleTrails = selected === "all"
        ? trails
        : trails.filter((trail) => trail.category === selected);

    trailGrid.innerHTML = visibleTrails
        .map((trail) => trailCardTemplate(trail, favorites))
        .join("");

    trailCount.textContent = `Showing ${visibleTrails.length} of ${trails.length} trails.`;
}

function renderFavorites() {
    const favorites = getFavorites();

    if (favorites.length === 0) {
        favoritesList.innerHTML = `<li>You have not saved any favorites yet.</li>`;
        return;
    }

    favoritesList.innerHTML = favorites
        .map((id) => trails.find((trail) => trail.id === id))
        .map((trail) => `<li>${trail.name} <button type="button" class="favorite-button" data-id="${trail.id}">Remove</button></li>`)
        .join("");
}

function toggleFavorite(id) {
    const favorites = getFavorites();

    if (favorites.includes(id)) {
        saveFavorites(favorites.filter((savedId) => savedId !== id));
    } else {
        saveFavorites([...favorites, id]);
    }

    renderTrails();
    renderFavorites();
}

function handleButtonClick(event) {
    const button = event.target.closest(".favorite-button");

    if (button) {
        toggleFavorite(Number(button.dataset.id));
    }
}

filterSelect.addEventListener("change", renderTrails);
trailGrid.addEventListener("click", handleButtonClick);
favoritesList.addEventListener("click", handleButtonClick);

renderTrails();
renderFavorites();
