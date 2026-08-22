/* =========================================================
   GLOBETROTTER — HOME PAGE JAVASCRIPT
   SCREEN 3
========================================================= */


/* =========================================================
   DESTINATION DATA
========================================================= */

const destinations = [

    {
        id: 1,
        name: "Tokyo",
        country: "Japan",
        region: "asia",
        rating: 4.9,
        popularity: 98,
        type: "adventure",
        image:
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 2,
        name: "Santorini",
        country: "Greece",
        region: "europe",
        rating: 4.8,
        popularity: 96,
        type: "relaxation",
        image:
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 3,
        name: "Paris",
        country: "France",
        region: "europe",
        rating: 4.9,
        popularity: 99,
        type: "relaxation",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 4,
        name: "Bali",
        country: "Indonesia",
        region: "asia",
        rating: 4.7,
        popularity: 95,
        type: "relaxation",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 5,
        name: "New York",
        country: "USA",
        region: "americas",
        rating: 4.8,
        popularity: 97,
        type: "adventure",
        image:
            "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 6,
        name: "Dubai",
        country: "UAE",
        region: "asia",
        rating: 4.7,
        popularity: 94,
        type: "adventure",
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 7,
        name: "Cape Town",
        country: "South Africa",
        region: "africa",
        rating: 4.8,
        popularity: 91,
        type: "adventure",
        image:
            "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 8,
        name: "London",
        country: "United Kingdom",
        region: "europe",
        rating: 4.8,
        popularity: 95,
        type: "popular",
        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 9,
        name: "Maldives",
        country: "Maldives",
        region: "asia",
        rating: 4.9,
        popularity: 93,
        type: "relaxation",
        image:
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 10,
        name: "Rio de Janeiro",
        country: "Brazil",
        region: "americas",
        rating: 4.7,
        popularity: 89,
        type: "adventure",
        image:
            "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=900&q=85"
    }

];



/* =========================================================
   PREVIOUS TRIPS DATA
========================================================= */

const previousTrips = [

    {
        id: 1,
        location: "Manali, India",
        date: "12 Jan — 18 Jan 2026",
        status: "Completed",
        image:
            "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 2,
        location: "Goa, India",
        date: "04 Mar — 09 Mar 2026",
        status: "Completed",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85"
    },

    {
        id: 3,
        location: "Dubai, UAE",
        date: "20 Apr — 27 Apr 2026",
        status: "Planning",
        image:
            "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85"
    }

];



/* =========================================================
   DOM ELEMENTS
========================================================= */

const destinationGrid =
    document.getElementById("destinationGrid");

const previousTripsGrid =
    document.getElementById("previousTripsGrid");

const destinationSearch =
    document.getElementById("destinationSearch");

const searchResults =
    document.getElementById("searchResults");

const searchResultGrid =
    document.getElementById("searchResultGrid");

const resultCount =
    document.getElementById("resultCount");

const clearSearch =
    document.getElementById("clearSearch");

const profileButton =
    document.getElementById("profileButton");

const profileDropdown =
    document.getElementById("profileDropdown");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");



/* =========================================================
   SAVED DESTINATIONS
========================================================= */

let savedDestinations =
    JSON.parse(
        localStorage.getItem("globetrotterSaved")
    ) || [];



/* =========================================================
   RENDER DESTINATIONS
========================================================= */

function renderDestinations(list = destinations) {

    if (!destinationGrid) return;


    destinationGrid.innerHTML = "";


    if (list.length === 0) {

        destinationGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">⌕</div>
                <h3>No destinations found</h3>
                <p>
                    Try another region or search term.
                </p>
            </div>
        `;

        return;
    }


    list.forEach(destination => {

        const isSaved =
            savedDestinations.includes(
                destination.id
            );


        const card =
            document.createElement("article");


        card.className =
            "destination-card";


        card.dataset.id =
            destination.id;


        card.innerHTML = `

            <div
                class="destination-image"
                style="
                    background-image:
                    url('${destination.image}');
                ">
            </div>


            <div class="destination-overlay">
            </div>


            <button
                class="
                    destination-heart
                    ${isSaved ? "saved" : ""}
                "
                data-heart="${destination.id}"
                aria-label="Save destination">

                ${isSaved ? "♥" : "♡"}

            </button>


            <div class="destination-info">

                <div class="destination-country">
                    ${destination.country}
                </div>

                <div class="destination-name">
                    ${destination.name}
                </div>

                <div class="destination-meta">

                    <span class="destination-rating">
                        ★ ${destination.rating}
                    </span>

                    <span>
                        •
                    </span>

                    <span>
                        ${destination.popularity}% popular
                    </span>

                </div>

            </div>
        `;


        destinationGrid.appendChild(card);

    });


    attachDestinationEvents();
}



/* =========================================================
   DESTINATION EVENTS
========================================================= */

function attachDestinationEvents() {

    const cards =
        document.querySelectorAll(
            ".destination-card"
        );


    cards.forEach(card => {

        card.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest(
                        ".destination-heart"
                    )
                ) {
                    return;
                }


                const id =
                    Number(card.dataset.id);


                const destination =
                    destinations.find(
                        item => item.id === id
                    );


                if (!destination) return;


                showToast(
                    `${destination.name} selected`
                );

            }
        );

    });


    const hearts =
        document.querySelectorAll(
            ".destination-heart"
        );


    hearts.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                const id =
                    Number(
                        button.dataset.heart
                    );


                toggleSavedDestination(id);

            }
        );

    });

}



/* =========================================================
   SAVE DESTINATION
========================================================= */

function toggleSavedDestination(id) {

    const index =
        savedDestinations.indexOf(id);


    if (index === -1) {

        savedDestinations.push(id);

        showToast(
            "Destination saved"
        );

    } else {

        savedDestinations.splice(
            index,
            1
        );

        showToast(
            "Destination removed"
        );

    }


    localStorage.setItem(
        "globetrotterSaved",
        JSON.stringify(savedDestinations)
    );


    renderDestinations();

}



/* =========================================================
   RENDER PREVIOUS TRIPS
========================================================= */

function renderPreviousTrips() {

    if (!previousTripsGrid) return;


    previousTripsGrid.innerHTML = "";


    previousTrips.forEach(trip => {

        const card =
            document.createElement("article");


        card.className =
            "trip-card";


        card.innerHTML = `

            <div
                class="trip-image"
                style="
                    background-image:
                    url('${trip.image}');
                ">
            </div>


            <span class="trip-status">
                ${trip.status}
            </span>


            <div class="trip-details">

                <div class="trip-location">
                    ${trip.location}
                </div>

                <div class="trip-date">
                    ${trip.date}
                </div>

            </div>

        `;


        card.addEventListener(
            "click",
            () => {

                showToast(
                    `Opening ${trip.location}`
                );

            }
        );


        previousTripsGrid.appendChild(card);

    });

}



/* =========================================================
   SEARCH
========================================================= */

function performSearch() {

    const query =
        destinationSearch.value
            .trim()
            .toLowerCase();


    if (!query) {

        searchResults.classList.add(
            "hidden"
        );

        clearSearch.style.display =
            "none";

        return;
    }


    clearSearch.style.display =
        "block";


    const results =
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

                );

            }
        );


    renderSearchResults(results);

}



/* =========================================================
   SEARCH RESULTS
========================================================= */

function renderSearchResults(results) {

    searchResults.classList.remove(
        "hidden"
    );


    resultCount.textContent =
        `${results.length} destination${
            results.length === 1
                ? ""
                : "s"
        }`;


    searchResultGrid.innerHTML = "";


    results.forEach(destination => {

        const card =
            document.createElement("article");


        card.className =
            "destination-card";


        card.innerHTML = `

            <div
                class="destination-image"
                style="
                    background-image:
                    url('${destination.image}');
                ">
            </div>

            <div class="destination-overlay">
            </div>

            <div class="destination-info">

                <div class="destination-country">
                    ${destination.country}
                </div>

                <div class="destination-name">
                    ${destination.name}
                </div>

                <div class="destination-meta">

                    <span class="destination-rating">
                        ★ ${destination.rating}
                    </span>

                </div>

            </div>
        `;


        searchResultGrid.appendChild(card);

    });


    if (results.length === 0) {

        searchResultGrid.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    ⌕
                </div>

                <h3>
                    Nothing found
                </h3>

                <p>
                    Try searching for another city
                    or country.
                </p>

            </div>

        `;

    }

}



/* =========================================================
   CLEAR SEARCH
========================================================= */

clearSearch.addEventListener(
    "click",
    () => {

        destinationSearch.value = "";

        searchResults.classList.add(
            "hidden"
        );

        clearSearch.style.display =
            "none";

        destinationSearch.focus();

    }
);



destinationSearch.addEventListener(
    "input",
    performSearch
);



/* =========================================================
   REGION FILTER
========================================================= */

const regionTabs =
    document.querySelectorAll(
        ".region-tab"
    );


regionTabs.forEach(tab => {

    tab.addEventListener(
        "click",
        () => {

            regionTabs.forEach(
                item =>
                    item.classList.remove(
                        "active"
                    )
            );


            tab.classList.add("active");


            const region =
                tab.dataset.region;


            if (region === "all") {

                renderDestinations(
                    destinations
                );

                return;
            }


            const filtered =
                destinations.filter(
                    destination =>
                        destination.region === region
                );


            renderDestinations(
                filtered
            );

        }
    );

});



/* =========================================================
   PROFILE DROPDOWN
========================================================= */

profileButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        profileDropdown.classList.toggle(
            "hidden"
        );

    }
);



document.addEventListener(
    "click",
    event => {

        if (
            !event.target.closest(
                "#profileDropdown"
            )
            &&
            !event.target.closest(
                "#profileButton"
            )
        ) {

            profileDropdown.classList.add(
                "hidden"
            );

        }

    }
);



/* =========================================================
   LOGOUT
========================================================= */

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


logoutButton.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "globetrotterUser"
        );


        showToast(
            "Logged out successfully"
        );


        setTimeout(
            () => {

                window.location.href =
                    "../index.html";

            },
            800
        );

    }
);



/* =========================================================
   NAVIGATION HELPERS
========================================================= */

function goToCreateTrip() {

    window.location.href =
        "create-trip.html";

}


function goToCommunity() {

    window.location.href =
        "community.html";

}


function goToMyTrips() {

    window.location.href =
        "my-trips.html";

}



/* =========================================================
   PLAN TRIP BUTTONS
========================================================= */

const heroPlanButton =
    document.getElementById(
        "heroPlanButton"
    );


const featuredButton =
    document.getElementById(
        "featuredButton"
    );


const quickPlanButton =
    document.getElementById(
        "quickPlanButton"
    );


heroPlanButton.addEventListener(
    "click",
    goToCreateTrip
);


featuredButton.addEventListener(
    "click",
    goToCreateTrip
);


quickPlanButton.addEventListener(
    "click",
    goToCreateTrip
);



/* =========================================================
   EXPLORE BUTTON
========================================================= */

const exploreButton =
    document.getElementById(
        "exploreButton"
    );


exploreButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("destinations")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);



/* =========================================================
   COMMUNITY BUTTON
========================================================= */

const communityButton =
    document.getElementById(
        "communityButton"
    );


communityButton.addEventListener(
    "click",
    goToCommunity
);



/* =========================================================
   VIEW ALL TRIPS
========================================================= */

const viewAllTrips =
    document.getElementById(
        "viewAllTrips"
    );


viewAllTrips.addEventListener(
    "click",
    goToMyTrips
);



/* =========================================================
   VIEW ALL DESTINATIONS
========================================================= */

const viewAllDestinations =
    document.getElementById(
        "viewAllDestinations"
    );


viewAllDestinations.addEventListener(
    "click",
    () => {

        regionTabs.forEach(
            tab =>
                tab.classList.remove(
                    "active"
                )
        );


        document
            .querySelector(
                '.region-tab[data-region="all"]'
            )
            .classList.add("active");


        renderDestinations(
            destinations
        );

    }
);



/* =========================================================
   NOTIFICATION BUTTON
========================================================= */

const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );


notificationBtn.addEventListener(
    "click",
    () => {

        showToast(
            "No new notifications"
        );

    }
);



/* =========================================================
   FLOATING MENUS
========================================================= */

const groupButton =
    document.getElementById(
        "groupButton"
    );


const filterButton =
    document.getElementById(
        "filterButton"
    );


const sortButton =
    document.getElementById(
        "sortButton"
    );


const groupMenu =
    document.getElementById(
        "groupMenu"
    );


const filterMenu =
    document.getElementById(
        "filterMenu"
    );


const sortMenu =
    document.getElementById(
        "sortMenu"
    );



function closeFloatingMenus() {

    groupMenu.classList.add(
        "hidden"
    );

    filterMenu.classList.add(
        "hidden"
    );

    sortMenu.classList.add(
        "hidden"
    );

}



function positionMenu(
    button,
    menu
) {

    const rect =
        button.getBoundingClientRect();


    menu.style.top =
        `${rect.bottom + 7}px`;


    menu.style.left =
        `${rect.left}px`;

}



groupButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        filterMenu.classList.add(
            "hidden"
        );

        sortMenu.classList.add(
            "hidden"
        );


        groupMenu.classList.toggle(
            "hidden"
        );


        if (
            !groupMenu.classList.contains(
                "hidden"
            )
        ) {

            positionMenu(
                groupButton,
                groupMenu
            );

        }

    }
);



filterButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        groupMenu.classList.add(
            "hidden"
        );

        sortMenu.classList.add(
            "hidden"
        );


        filterMenu.classList.toggle(
            "hidden"
        );


        if (
            !filterMenu.classList.contains(
                "hidden"
            )
        ) {

            positionMenu(
                filterButton,
                filterMenu
            );

        }

    }
);



sortButton.addEventListener(
    "click",
    event => {

        event.stopPropagation();

        groupMenu.classList.add(
            "hidden"
        );

        filterMenu.classList.add(
            "hidden"
        );


        sortMenu.classList.toggle(
            "hidden"
        );


        if (
            !sortMenu.classList.contains(
                "hidden"
            )
        ) {

            positionMenu(
                sortButton,
                sortMenu
            );

        }

    }
);



document.addEventListener(
    "click",
    closeFloatingMenus
);



/* =========================================================
   GROUPING
========================================================= */

document
    .querySelectorAll(
        "[data-group]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const group =
                    button.dataset.group;


                closeFloatingMenus();


                if (group === "name") {

                    const sorted =
                        [...destinations]
                            .sort(
                                (a,b) =>
                                    a.name.localeCompare(
                                        b.name
                                    )
                            );

                    renderDestinations(
                        sorted
                    );

                    return;
                }


                if (group === "popularity") {

                    const sorted =
                        [...destinations]
                            .sort(
                                (a,b) =>
                                    b.popularity -
                                    a.popularity
                            );

                    renderDestinations(
                        sorted
                    );

                    showToast(
                        "Sorted by popularity"
                    );

                    return;
                }


                showToast(
                    `Grouped by ${group}`
                );

            }
        );

    });



/* =========================================================
   FILTER
========================================================= */

document
    .querySelectorAll(
        "[data-filter]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const filter =
                    button.dataset.filter;


                closeFloatingMenus();


                let results;


                if (
                    filter === "popular"
                ) {

                    results =
                        destinations.filter(
                            item =>
                                item.popularity >= 95
                        );

                }

                else if (
                    filter === "adventure"
                    ||
                    filter === "relaxation"
                ) {

                    results =
                        destinations.filter(
                            item =>
                                item.type === filter
                        );

                }

                else if (
                    filter === "budget"
                ) {

                    results =
                        destinations.filter(
                            item =>
                                item.popularity < 94
                        );

                }

                else {

                    results =
                        destinations;

                }


                renderDestinations(
                    results
                );


                showToast(
                    `${results.length} destinations found`
                );

            }
        );

    });



/* =========================================================
   SORT
========================================================= */

document
    .querySelectorAll(
        "[data-sort]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const sort =
                    button.dataset.sort;


                closeFloatingMenus();


                let sorted =
                    [...destinations];


                if (
                    sort === "rating"
                ) {

                    sorted.sort(
                        (a,b) =>
                            b.rating -
                            a.rating
                    );

                }


                else if (
                    sort === "popular"
                ) {

                    sorted.sort(
                        (a,b) =>
                            b.popularity -
                            a.popularity
                    );

                }


                else if (
                    sort === "name"
                ) {

                    sorted.sort(
                        (a,b) =>
                            a.name.localeCompare(
                                b.name
                            )
                    );

                }


                renderDestinations(
                    sorted
                );

            }
        );

    });



/* =========================================================
   TOAST FUNCTION
========================================================= */

let toastTimer;


function showToast(message) {

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}



/* =========================================================
   INITIALIZE
========================================================= */

function initializeHomePage() {

    renderDestinations();

    renderPreviousTrips();

}


initializeHomePage();

//test