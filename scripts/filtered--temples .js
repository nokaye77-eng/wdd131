```javascript
// ==========================================
// 1. ARRAY OF TEMPLE OBJECTS
// ==========================================

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },
    {
        templeName: "Salt Lake Temple",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 253015,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/salt-lake-temple/salt-lake-temple-53560.jpg"
    },
    {
        templeName: "Accra Ghana",
        location: "Accra, Ghana",
        dedicated: "2004, January, 11",
        area: 17500,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-3944.jpg"
    },
    {
        templeName: "Rome Italy",
        location: "Rome, Italy",
        dedicated: "2019, March, 10",
        area: 41010,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-4456.jpg"
    }
];


// ==========================================
// 2. HAMBURGER MENU
// ==========================================

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


// ==========================================
// 3. DISPLAY TEMPLE CARDS
// ==========================================

const templesContainer = document.querySelector("#temples-container");

function displayTemples(templeList) {

    templesContainer.innerHTML = "";

    templeList.forEach((temple) => {

        const templeCard = document.createElement("article");

        templeCard.classList.add("temple-card");

        templeCard.innerHTML = `
            <h2>${temple.templeName}</h2>

            <p><strong>Location:</strong> ${temple.location}</p>

            <p><strong>Dedicated:</strong> ${temple.dedicated}</p>

            <p><strong>Area:</strong> ${temple.area.toLocaleString()} sq ft</p>

            <img
                src="${temple.imageUrl}"
                alt="${temple.templeName}"
                loading="lazy"
                width="400"
                height="250"
            >
        `;

        templesContainer.appendChild(templeCard);

    });
}


// ==========================================
// 4. NAVIGATION FILTERS
// ==========================================

const homeLink = document.querySelector("#home");
const oldLink = document.querySelector("#old");
const newLink = document.querySelector("#new");
const largeLink = document.querySelector("#large");
const smallLink = document.querySelector("#small");


// HOME: Display all temples

homeLink.addEventListener("click", (event) => {

    event.preventDefault();

    displayTemples(temples);

});


// OLD: Temples dedicated before 1900

oldLink.addEventListener("click", (event) => {

    event.preventDefault();

    const oldTemples = temples.filter((temple) => {

        const year = Number(temple.dedicated.split(",")[0]);

        return year < 1900;

    });

    displayTemples(oldTemples);

});


// NEW: Temples dedicated after 2000

newLink.addEventListener("click", (event) => {

    event.preventDefault();

    const newTemples = temples.filter((temple) => {

        const year = Number(temple.dedicated.split(",")[0]);

        return year > 2000;

    });

    displayTemples(newTemples);

});


// LARGE: Temples larger than 90,000 square feet

largeLink.addEventListener("click", (event) => {

    event.preventDefault();

    const largeTemples = temples.filter((temple) => {

        return temple.area > 90000;

    });

    displayTemples(largeTemples);

});


// SMALL: Temples smaller than 10,000 square feet

smallLink.addEventListener("click", (event) => {

    event.preventDefault();

    const smallTemples = temples.filter((temple) => {

        return temple.area < 10000;

    });

    displayTemples(smallTemples);

});


// ==========================================
// 5. DISPLAY ALL TEMPLES WHEN PAGE LOADS
// ==========================================

displayTemples(temples);
```