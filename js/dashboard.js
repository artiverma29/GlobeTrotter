/* =========================================================
   GLOBETROTTER
   DASHBOARD / SCREEN 3
========================================================= */

"use strict";


/* =========================================================
   DESTINATION DATA
========================================================= */

const destinations = [

    {
        id: 1,
        name: "Kyoto",
        country: "Japan",
        region: "Asia",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 2,
        name: "Santorini",
        country: "Greece",
        region: "Europe",
        category: "Beach",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 3,
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        category: "Nature",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 4,
        name: "Paris",
        country: "France",
        region: "Europe",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 5,
        name: "New York",
        country: "USA",
        region: "Americas",
        category: "City",
        image:
            "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 6,
        name: "Cape Town",
        country: "South Africa",
        region: "Africa",
        category: "Nature",
        image:
            "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 7,
        name: "Dubai",
        country: "UAE",
        region: "Asia",
        category: "Luxury",
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 8,
        name: "Sydney",
        country: "Australia",
        region: "Oceania",
        category: "Beach",
        image:
            "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d6?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 9,
        name: "Rome",
        country: "Italy",
        region: "Europe",
        category: "History",
        image:
            "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 10,
        name: "Marrakech",
        country: "Morocco",
        region: "Africa",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=900&q=80"
    }

];


/* =========================================================
   DEFAULT TRIPS
========================================================= */

const defaultTrips = [

    {
        id: 1,
        destination: "Tokyo",
        country: "Japan",
        startDate: "2025-03-10",
        endDate: "2025-03-17",
        status: "Completed",
        image:
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 2,
        destination: "Manali",
        country: "India",
        startDate: "2025-06-12",
        endDate: "2025-06-17",
        status: "Completed",
        image:
            "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80"
    },

    {
        id: 3,
        destination: "London",
        country: "United Kingdom",
        startDate: "2025-09-02",
        endDate: "2025-09-08",
        status: "Completed",
        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80"
    }

];


/* =========================================================
   GLOBAL STATE
========================================================= */

let currentDestinations = [...destinations];

let selectedRegions = [];


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeDashboard();

    }
);


/* =========================================================
   INITIALIZE
========================================================= */

function initializeDashboard() {

    loadUser();

    loadDestinations();

    loadTrips();

    setupNavigation();

    setupSearch();

    setupFilters();

    setupNotifications();

    setupProfileMenu();

    setupButtons();

}


/* =========================================================
   LOAD USER
========================================================= */

function loadUser() {

    let user = null;

    try {

        user =
            JSON.parse(
                localStorage.getItem(
                    "globetrotterUser"
                )
            );

    } catch (error) {

        console.warn(
            "Could not read user data."
        );

    }


    /*
       If the registration page stores
       user information, this will use it.

       Otherwise we use a default name.
    */

    const userName =
        user?.firstName ||
        user?.username ||
        user?.name ||
        localStorage.getItem(
            "globetrotterUsername"
        ) ||
        "Traveller";


    const profileName =
        document.getElementById(
            "profileName"
        );

    const profileAvatar =
        document.getElementById(
            "profileAvatar"
        );


    if (profileName) {

        profileName.textContent =
            userName;

    }


    if (profileAvatar) {

        profileAvatar.textContent =
            userName
                .charAt(0)
                .toUpperCase();

    }

}


/* =========================================================
   LOAD DESTINATIONS
========================================================= */

function loadDestinations() {

    currentDestinations =
        [...destinations];

    renderDestinations(
        currentDestinations
    );

}


/* =========================================================
   RENDER DESTINATIONS
========================================================= */

function renderDestinations(
    data
) {

    const grid =
        document.getElementById(
            "destinationGrid"
        );


    if (!grid) return;


    grid.innerHTML = "";


    if (!data.length) {

        grid.innerHTML = `

            <div
                style="
                    grid-column:1/-1;
                    padding:50px;
                    text-align:center;
                    border:1px dashed rgba(255,255,255,.1);
                    border-radius:15px;
                    color:#777;
                "
            >

                No destinations found.

            </div>

        `;

        return;

    }


    data.slice(0, 5).forEach(
        destination => {

            const card =
                createDestinationCard(
                    destination
                );

            grid.appendChild(card);

        }
    );

}


/* =========================================================
   CREATE DESTINATION CARD
========================================================= */

function createDestinationCard(
    destination
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "destination-card";


    card.dataset.id =
        destination.id;


    card.innerHTML = `

        <div
            class="destination-image"
            style="
                background-image:
                url('${destination.image}')
            "
        ></div>

        <div
            class="destination-overlay"
        ></div>

        <div
            class="destination-content"
        >

            <span
                class="destination-region"
            >
                ${destination.region}
            </span>

            <h3>
                ${destination.name}
            </h3>

            <span
                class="destination-country"
            >
                ${destination.country}
            </span>

        </div>

    `;


    card.addEventListener(
        "click",
        () => {

            openDestination(
                destination
            );

        }
    );


    return card;

}


/* =========================================================
   OPEN DESTINATION
========================================================= */

function openDestination(
    destination
) {

    /*
       For now, clicking a destination
       takes the user to Create Trip.

       Later we can create a complete
       destination details page.
    */

    localStorage.setItem(
        "selectedDestination",
        JSON.stringify(
            destination
        )
    );


    window.location.href =
        "create-trip.html";

}


/* =========================================================
   LOAD TRIPS
========================================================= */

function loadTrips() {

    let trips = [];

    try {

        trips =
            JSON.parse(
                localStorage.getItem(
                    "globetrotterTrips"
                )
            ) || [];

    } catch (error) {

        trips = [];

    }


    /*
       If the user has never created
       trips, show demo trips.

       Once actual trips are created,
       those will replace these.
    */

    if (!trips.length) {

        trips =
            defaultTrips;

    }


    renderTrips(trips);

}


/* =========================================================
   RENDER TRIPS
========================================================= */

function renderTrips(
    trips
) {

    const grid =
        document.getElementById(
            "tripGrid"
        );

    const empty =
        document.getElementById(
            "emptyTrips"
        );


    if (!grid) return;


    grid.innerHTML = "";


    if (!trips.length) {

        if (empty) {

            empty.hidden = false;

        }

        return;

    }


    if (empty) {

        empty.hidden = true;

    }


    trips
        .slice(0, 4)
        .forEach(
            trip => {

                const card =
                    createTripCard(
                        trip
                    );

                grid.appendChild(card);

            }
        );

}


/* =========================================================
   CREATE TRIP CARD
========================================================= */

function createTripCard(
    trip
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "trip-card";


    card.innerHTML = `

        <div
            class="trip-image"
            style="
                background-image:
                url('${trip.image}')
            "
        ></div>

        <div
            class="trip-info"
        >

            <h3>
                ${trip.destination}
            </h3>

            <div
                class="trip-meta"
            >

                <span>
                    ${formatDate(trip.startDate)}
                </span>

                <span
                    class="trip-status"
                >
                    ${trip.status || "Planned"}
                </span>

            </div>

        </div>

    `;


    card.addEventListener(
        "click",
        () => {

            localStorage.setItem(
                "selectedTrip",
                JSON.stringify(
                    trip
                )
            );


            /*
               Connect later to itinerary
               screen.
            */

            window.location.href =
                "itinerary.html";

        }
    );


    return card;

}


/* =========================================================
   DATE FORMAT
========================================================= */

function formatDate(
    dateString
) {

    if (!dateString) {

        return "Date not set";

    }


    const date =
        new Date(dateString);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return dateString;

    }


    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}


/* =========================================================
   SEARCH
========================================================= */

function setupSearch() {

    const input =
        document.getElementById(
            "destinationSearch"
        );

    const clearButton =
        document.getElementById(
            "clearSearch"
        );

    const resultMessage =
        document.getElementById(
            "searchResultMessage"
        );


    if (!input) return;


    input.addEventListener(
        "input",
        () => {

            const query =
                input.value
                    .trim()
                    .toLowerCase();


            if (clearButton) {

                clearButton.classList.toggle(
                    "visible",
                    query.length > 0
                );

            }


            let results =
                destinations.filter(
                    destination => {

                        return (

                            destination.name
                                .toLowerCase()
                                .includes(query)

                            ||

                            destination.country
                                .toLowerCase()
                                .includes(query)

                            ||

                            destination.region
                                .toLowerCase()
                                .includes(query)

                            ||

                            destination.category
                                .toLowerCase()
                                .includes(query)

                        );

                    }
                );


            if (selectedRegions.length) {

                results =
                    results.filter(
                        destination =>
                            selectedRegions.includes(
                                destination.region
                            )
                    );

            }


            currentDestinations =
                results;


            renderDestinations(
                results
            );


            if (resultMessage) {

                if (query) {

                    resultMessage.textContent =
                        `${results.length} destination${
                            results.length === 1
                                ? ""
                                : "s"
                        } found`;

                } else {

                    resultMessage.textContent =
                        "";

                }

            }

        }
    );


    if (clearButton) {

        clearButton.addEventListener(
            "click",
            () => {

                input.value = "";

                clearButton.classList.remove(
                    "visible"
                );

                currentDestinations =
                    [...destinations];

                renderDestinations(
                    currentDestinations
                );

                if (resultMessage) {

                    resultMessage.textContent =
                        "";

                }

                input.focus();

            }
        );

    }

}


/* =========================================================
   FILTERS
========================================================= */

function setupFilters() {

    const filterButton =
        document.getElementById(
            "filterButton"
        );

    const modal =
        document.getElementById(
            "filterModal"
        );

    const closeButton =
        document.getElementById(
            "closeFilterModal"
        );

    const applyButton =
        document.getElementById(
            "applyFilters"
        );


    if (
        !filterButton ||
        !modal
    ) {

        return;

    }


    filterButton.addEventListener(
        "click",
        () => {

            modal.classList.add(
                "show"
            );

        }
    );


    closeButton?.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "show"
            );

        }
    );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                modal.classList.remove(
                    "show"
                );

            }

        }
    );


    applyButton?.addEventListener(
        "click",
        () => {

            const checkboxes =
                document.querySelectorAll(
                    ".region-filter:checked"
                );


            selectedRegions =
                Array.from(
                    checkboxes
                ).map(
                    checkbox =>
                        checkbox.value
                );


            const searchInput =
                document.getElementById(
                    "destinationSearch"
                );


            const query =
                searchInput
                    ?.value
                    .trim()
                    .toLowerCase() || "";


            let results =
                destinations.filter(
                    destination => {

                        const matchesSearch =
                            !query ||
                            destination.name
                                .toLowerCase()
                                .includes(query) ||
                            destination.country
                                .toLowerCase()
                                .includes(query) ||
                            destination.region
                                .toLowerCase()
                                .includes(query);


                        const matchesRegion =
                            !selectedRegions.length ||
                            selectedRegions.includes(
                                destination.region
                            );


                        return (
                            matchesSearch &&
                            matchesRegion
                        );

                    }
                );


            currentDestinations =
                results;


            renderDestinations(
                results
            );


            modal.classList.remove(
                "show"
            );

        }
    );

}


/* =========================================================
   SORT BUTTON
========================================================= */

function setupSort() {

    const sortButton =
        document.getElementById(
            "sortButton"
        );

    if (!sortButton) return;


    sortButton.addEventListener(
        "click",
        () => {

            const sorted =
                [...currentDestinations]
                    .sort(
                        (a, b) =>
                            a.name.localeCompare(
                                b.name
                            )
                    );


            currentDestinations =
                sorted;


            renderDestinations(
                sorted
            );

        }
    );

}


/* =========================================================
   GROUP BUTTON
========================================================= */

function setupGroup() {

    const groupButton =
        document.getElementById(
            "groupButton"
        );

    if (!groupButton) return;


    groupButton.addEventListener(
        "click",
        () => {

            const grouped =
                [...currentDestinations]
                    .sort(
                        (a, b) =>
                            a.region.localeCompare(
                                b.region
                            )
                    );


            currentDestinations =
                grouped;


            renderDestinations(
                grouped
            );

        }
    );

}


/* =========================================================
   NOTIFICATIONS
========================================================= */

function setupNotifications() {

    const button =
        document.getElementById(
            "notificationButton"
        );

    const panel =
        document.getElementById(
            "notificationPanel"
        );

    const close =
        document.getElementById(
            "closeNotifications"
        );


    if (!button || !panel) return;


    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            panel.classList.toggle(
                "show"
            );

        }
    );


    close?.addEventListener(
        "click",
        () => {

            panel.classList.remove(
                "show"
            );

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !panel.contains(
                    event.target
                ) &&
                event.target !== button
            ) {

                panel.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =========================================================
   PROFILE MENU
========================================================= */

function setupProfileMenu() {

    const button =
        document.getElementById(
            "profileButton"
        );

    const dropdown =
        document.getElementById(
            "profileDropdown"
        );


    if (!button || !dropdown) {
        return;
    }


    button.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            dropdown.classList.toggle(
                "show"
            );

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !dropdown.contains(
                    event.target
                ) &&
                event.target !== button
            ) {

                dropdown.classList.remove(
                    "show"
                );

            }

        }
    );

}


/* =========================================================
   NAVIGATION BUTTONS
========================================================= */

function setupNavigation() {

    setupSort();

    setupGroup();


    const planButtons = [

        "heroPlanTripButton",
        "emptyPlanButton",
        "ctaPlanButton"

    ];


    planButtons.forEach(
        id => {

            const button =
                document.getElementById(
                    id
                );


            if (!button) return;


            button.addEventListener(
                "click",
                () => {

                    window.location.href =
                        "create-trip.html";

                }
            );

        }
    );


    const exploreButton =
        document.getElementById(
            "exploreButton"
        );


    exploreButton?.addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "destinationSearchSection"
                )
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}


/* =========================================================
   OTHER BUTTONS
========================================================= */

function setupButtons() {

    const viewAllDestinations =
        document.getElementById(
            "viewAllDestinations"
        );


    viewAllDestinations?.addEventListener(
        "click",
        () => {

            /*
               We don't need a separate page yet.
               Show all destinations by expanding
               the grid.
            */

            renderAllDestinations();

        }
    );


    const viewAllTrips =
        document.getElementById(
            "viewAllTrips"
        );


    viewAllTrips?.addEventListener(
        "click",
        () => {

            window.location.href =
                "my-trips.html";

        }
    );


    const emptyPlanButton =
        document.getElementById(
            "emptyPlanButton"
        );


    emptyPlanButton?.addEventListener(
        "click",
        () => {

            window.location.href =
                "create-trip.html";

        }
    );


    const logout =
        document.getElementById(
            "logoutButton"
        );


    logout?.addEventListener(
        "click",
        () => {

            /*
               Remove session information.
            */

            localStorage.removeItem(
                "globetrotterLoggedIn"
            );


            localStorage.removeItem(
                "globetrotterUsername"
            );


            /*
               Keep registered user data
               if desired.
            */


            window.location.href =
                "../index.html";

        }
    );

}


/* =========================================================
   SHOW ALL DESTINATIONS
========================================================= */

function renderAllDestinations() {

    const grid =
        document.getElementById(
            "destinationGrid"
        );


    if (!grid) return;


    grid.innerHTML = "";


    currentDestinations
        .forEach(
            destination => {

                grid.appendChild(
                    createDestinationCard(
                        destination
                    )
                );

            }
        );


    const button =
        document.getElementById(
            "viewAllDestinations"
        );


    if (button) {

        button.innerHTML =
            `Show less <span>↑</span>`;

        button.onclick =
            () => {

                renderDestinations(
                    currentDestinations
                );

                button.innerHTML =
                    `View all <span>→</span>`;

                button.onclick =
                    renderAllDestinations;

            };

    }

}