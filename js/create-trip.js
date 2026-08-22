/* =========================================================
   GLOBETROTTER
   MY TRIPS / SCREEN 6
========================================================= */


/* =========================================================
   SAMPLE DATA
   Used only when there are no trips saved yet.
========================================================= */

const demoTrips = [

    {
        id: "trip-001",

        title: "Tokyo Adventure",

        destination: "Tokyo, Japan",

        startDate: "2026-10-12",

        endDate: "2026-10-19",

        status: "upcoming",

        budget: 85000,

        activities: 8,

        description:
            "Explore Tokyo's futuristic streets, traditional temples, food markets and hidden neighbourhoods.",

        image:
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80"
    },


    {
        id: "trip-002",

        title: "Goa Escape",

        destination: "Goa, India",

        startDate: "2026-09-03",

        endDate: "2026-09-07",

        status: "upcoming",

        budget: 28000,

        activities: 6,

        description:
            "A relaxing coastal getaway with beaches, cafes, sunsets and a little adventure.",

        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80"
    },


    {
        id: "trip-003",

        title: "Paris Weekend",

        destination: "Paris, France",

        startDate: "2026-08-10",

        endDate: "2026-08-14",

        status: "ongoing",

        budget: 92000,

        activities: 10,

        description:
            "A city adventure through Parisian streets, museums, cafes and iconic landmarks.",

        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80"
    },


    {
        id: "trip-004",

        title: "Dubai Exploration",

        destination: "Dubai, UAE",

        startDate: "2026-05-12",

        endDate: "2026-05-17",

        status: "completed",

        budget: 65000,

        activities: 9,

        description:
            "Five days exploring Dubai's architecture, desert landscapes and nightlife.",

        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80"
    },


    {
        id: "trip-005",

        title: "Kerala Trails",

        destination: "Kerala, India",

        startDate: "2026-03-02",

        endDate: "2026-03-08",

        status: "completed",

        budget: 32000,

        activities: 12,

        description:
            "A slow journey through Kerala's backwaters, hills, forests and coastal towns.",

        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80"
    },


    {
        id: "trip-006",

        title: "Singapore City",

        destination: "Singapore",

        startDate: "2026-01-14",

        endDate: "2026-01-18",

        status: "completed",

        budget: 54000,

        activities: 7,

        description:
            "Discover gardens, futuristic architecture, street food and the vibrant city centre.",

        image:
            "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80"
    }

];


/* =========================================================
   GLOBAL STATE
========================================================= */

let trips = [];

let currentFilter = "all";

let selectedTrip = null;


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeTripsPage
);


function initializeTripsPage() {

    loadTrips();

    setupSearch();

    setupFilters();

    setupSorting();

    setupButtons();

    setupProfileMenu();

    updateUserInformation();

    renderTrips();

    updateStatistics();
}


/* =========================================================
   LOAD TRIPS
========================================================= */

function loadTrips() {

    try {

        const savedTrips =
            localStorage.getItem(
                "globetrotterTrips"
            );


        if (savedTrips) {

            const parsedTrips =
                JSON.parse(savedTrips);


            if (
                Array.isArray(parsedTrips) &&
                parsedTrips.length > 0
            ) {

                trips = parsedTrips;

                return;
            }
        }

    } catch (error) {

        console.error(
            "Could not load saved trips:",
            error
        );
    }


    /*
       If the user hasn't created a trip yet,
       show demo trips.

       This makes the page look complete
       during development.
    */

    trips = [...demoTrips];
}


/* =========================================================
   SAVE TRIPS
========================================================= */

function saveTrips() {

    try {

        localStorage.setItem(
            "globetrotterTrips",
            JSON.stringify(trips)
        );

    } catch (error) {

        console.error(
            "Could not save trips:",
            error
        );
    }
}


/* =========================================================
   RENDER
========================================================= */

function renderTrips() {

    const grid =
        document.getElementById(
            "tripGrid"
        );

    const emptyState =
        document.getElementById(
            "emptyState"
        );


    if (!grid) return;


    let filteredTrips =
        getFilteredTrips();


    filteredTrips =
        sortTrips(
            filteredTrips
        );


    grid.innerHTML = "";


    if (
        filteredTrips.length === 0
    ) {

        emptyState.classList.remove(
            "hidden"
        );

        grid.classList.add(
            "hidden"
        );

        updateResultText(0);

        return;

    } else {

        emptyState.classList.add(
            "hidden"
        );

        grid.classList.remove(
            "hidden"
        );
    }


    filteredTrips.forEach(
        trip => {

            grid.appendChild(
                createTripCard(trip)
            );

        }
    );


    updateResultText(
        filteredTrips.length
    );
}


/* =========================================================
   CREATE CARD
========================================================= */

function createTripCard(trip) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "trip-card";


    card.dataset.id =
        trip.id;


    const start =
        formatDate(
            trip.startDate
        );


    const end =
        formatDate(
            trip.endDate
        );


    const duration =
        calculateDuration(
            trip.startDate,
            trip.endDate
        );


    card.innerHTML = `

        <div
            class="trip-image"
            style="
                background-image:
                url('${trip.image}');
            "
        >

            <span class="trip-status">
                ${capitalize(trip.status)}
            </span>


            <div class="trip-image-title">

                <h3>
                    ${escapeHTML(trip.title)}
                </h3>

                <span>
                    ${escapeHTML(trip.destination)}
                </span>

            </div>

        </div>


        <div class="trip-content">

            <div class="trip-meta">

                <div class="meta-item">

                    <span>
                        DATES
                    </span>

                    <strong>
                        ${start} — ${end}
                    </strong>

                </div>


                <div class="meta-item">

                    <span>
                        DURATION
                    </span>

                    <strong>
                        ${duration} days
                    </strong>

                </div>

            </div>


            <div class="trip-description">

                ${escapeHTML(
                    trip.description ||
                    "No description available."
                )}

            </div>


            <div class="trip-footer">

                <span class="trip-budget">

                    Budget:
                    ${formatCurrency(
                        trip.budget
                    )}

                </span>


                <span class="view-trip">

                    View trip →

                </span>

            </div>

        </div>
    `;


    card.addEventListener(
        "click",
        () => openTripModal(trip)
    );


    return card;
}


/* =========================================================
   FILTERING
========================================================= */

function getFilteredTrips() {

    const searchInput =
        document.getElementById(
            "tripSearch"
        );


    const search =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    return trips.filter(
        trip => {

            const matchesFilter =
                currentFilter === "all" ||
                trip.status === currentFilter;


            const matchesSearch =
                !search ||
                trip.title
                    .toLowerCase()
                    .includes(search) ||

                trip.destination
                    .toLowerCase()
                    .includes(search);


            return (
                matchesFilter &&
                matchesSearch
            );
        }
    );
}


/* =========================================================
   SEARCH
========================================================= */

function setupSearch() {

    const search =
        document.getElementById(
            "tripSearch"
        );


    if (!search) return;


    search.addEventListener(
        "input",
        renderTrips
    );
}


/* =========================================================
   FILTER BUTTONS
========================================================= */

function setupFilters() {

    const buttons =
        document.querySelectorAll(
            ".filter-btn"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    buttons.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                    button.classList.add(
                        "active"
                    );


                    currentFilter =
                        button.dataset.filter;


                    renderTrips();
                }
            );

        }
    );
}


/* =========================================================
   SORTING
========================================================= */

function setupSorting() {

    const sort =
        document.getElementById(
            "sortTrips"
        );


    if (!sort) return;


    sort.addEventListener(
        "change",
        renderTrips
    );
}


function sortTrips(list) {

    const sortElement =
        document.getElementById(
            "sortTrips"
        );


    const sortType =
        sortElement
            ? sortElement.value
            : "date";


    const copied =
        [...list];


    if (
        sortType === "name"
    ) {

        return copied.sort(
            (a, b) =>
                a.title.localeCompare(
                    b.title
                )
        );
    }


    if (
        sortType === "budget"
    ) {

        return copied.sort(
            (a, b) =>
                Number(b.budget || 0) -
                Number(a.budget || 0)
        );
    }


    return copied.sort(
        (a, b) =>
            new Date(a.startDate) -
            new Date(b.startDate)
    );
}


/* =========================================================
   STATISTICS
========================================================= */

function updateStatistics() {

    const upcoming =
        trips.filter(
            trip =>
                trip.status ===
                "upcoming"
        ).length;


    const ongoing =
        trips.filter(
            trip =>
                trip.status ===
                "ongoing"
        ).length;


    const completed =
        trips.filter(
            trip =>
                trip.status ===
                "completed"
        ).length;


    /*
       Count destinations rather than
       literally counting countries.
       Later this can be replaced by
       country data from the API.
    */

    const places =
        new Set(
            trips.map(
                trip =>
                    trip.destination
            )
        ).size;


    setText(
        "upcomingCount",
        upcoming
    );

    setText(
        "ongoingCount",
        ongoing
    );

    setText(
        "completedCount",
        completed
    );

    setText(
        "countriesCount",
        places
    );
}


/* =========================================================
   RESULT TEXT
========================================================= */

function updateResultText(count) {

    const element =
        document.getElementById(
            "tripResultText"
        );


    if (!element) return;


    if (
        currentFilter === "all"
    ) {

        element.textContent =
            `Showing ${count} ${
                count === 1
                    ? "trip"
                    : "trips"
            }`;

    } else {

        element.textContent =
            `Showing ${count} ${
                currentFilter
            } ${
                count === 1
                    ? "trip"
                    : "trips"
            }`;
    }
}


/* =========================================================
   TRIP MODAL
========================================================= */

function openTripModal(trip) {

    selectedTrip =
        trip;


    const modal =
        document.getElementById(
            "tripModal"
        );


    const hero =
        document.getElementById(
            "modalHero"
        );


    hero.style.backgroundImage =
        `url('${trip.image}')`;


    setText(
        "modalTitle",
        trip.title
    );


    setText(
        "modalDestination",
        trip.destination
    );


    setText(
        "modalStatus",
        capitalize(
            trip.status
        )
    );


    setText(
        "modalDate",
        `${formatDate(
            trip.startDate
        )} — ${formatDate(
            trip.endDate
        )}`
    );


    setText(
        "modalDuration",
        `${calculateDuration(
            trip.startDate,
            trip.endDate
        )} days`
    );


    setText(
        "modalBudget",
        formatCurrency(
            trip.budget
        )
    );


    setText(
        "modalActivities",
        `${trip.activities || 0}`
    );


    setText(
        "modalDescription",
        trip.description ||
        "No description available."
    );


    modal.classList.remove(
        "hidden"
    );


    document.body.style.overflow =
        "hidden";
}


function closeTripModal() {

    const modal =
        document.getElementById(
            "tripModal"
        );


    modal.classList.add(
        "hidden"
    );


    document.body.style.overflow =
        "";
}


/* =========================================================
   MODAL ACTIONS
========================================================= */

function openSelectedTrip() {

    if (!selectedTrip) return;


    /*
       Store the selected trip so
       itinerary.html can use it.
    */

    localStorage.setItem(
        "selectedTrip",
        JSON.stringify(
            selectedTrip
        )
    );


    window.location.href =
        "itinerary.html";
}


function editSelectedTrip() {

    if (!selectedTrip) return;


    localStorage.setItem(
        "editingTrip",
        JSON.stringify(
            selectedTrip
        )
    );


    window.location.href =
        "create-trip.html";
}


/* =========================================================
   BUTTON SETUP
========================================================= */

function setupButtons() {

    const createButton =
        document.getElementById(
            "createTripBtn"
        );


    if (createButton) {

        createButton.addEventListener(
            "click",
            goToCreateTrip
        );
    }


    const notification =
        document.getElementById(
            "notificationBtn"
        );


    if (notification) {

        notification.addEventListener(
            "click",
            () => {

                alert(
                    "You're all caught up! No new notifications."
                );

            }
        );
    }
}


/* =========================================================
   PROFILE MENU
========================================================= */

function setupProfileMenu() {

    const profileButton =
        document.getElementById(
            "profileButton"
        );


    const profileMenu =
        document.getElementById(
            "profileMenu"
        );


    if (
        !profileButton ||
        !profileMenu
    ) {
        return;
    }


    profileButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            profileMenu.classList.toggle(
                "hidden"
            );
        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !profileMenu.contains(
                    event.target
                )
            ) {

                profileMenu.classList.add(
                    "hidden"
                );
            }
        }
    );
}


/* =========================================================
   USER INFORMATION
========================================================= */

function updateUserInformation() {

    let user = null;


    try {

        const savedUser =
            localStorage.getItem(
                "globetrotterUser"
            );


        if (savedUser) {

            user =
                JSON.parse(
                    savedUser
                );
        }

    } catch (error) {

        console.log(
            "No user information found."
        );
    }


    const username =
        user?.username ||
        user?.firstName ||
        localStorage.getItem(
            "username"
        ) ||
        "Guest";


    const initial =
        username
            .charAt(0)
            .toUpperCase();


    setText(
        "profileInitial",
        initial
    );


    setText(
        "menuAvatar",
        initial
    );


    setText(
        "menuUsername",
        username
    );
}


/* =========================================================
   NAVIGATION
========================================================= */

function goHome() {

    window.location.href =
        "../index.html";
}


function goToCreateTrip() {

    window.location.href =
        "create-trip.html";
}


function openProfile() {

    window.location.href =
        "profile.html";
}


function openCalendar() {

    window.location.href =
        "calendar.html";
}


function openCommunity() {

    window.location.href =
        "community.html";
}


function logoutUser() {

    /*
       We intentionally do NOT delete trips.

       The user's journeys should remain saved.
    */

    localStorage.removeItem(
        "globetrotterLoggedIn"
    );


    window.location.href =
        "../index.html";
}


/* =========================================================
   UTILITIES
========================================================= */

function setText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;
    }
}


function capitalize(value) {

    if (!value) return "";

    return (
        value.charAt(0).toUpperCase() +
        value.slice(1)
    );
}


function formatCurrency(value) {

    const number =
        Number(value || 0);


    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(number);
}


function formatDate(date) {

    if (!date) return "—";


    const parsed =
        new Date(date);


    if (
        Number.isNaN(
            parsed.getTime()
        )
    ) {

        return date;
    }


    return parsed.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}


function calculateDuration(
    start,
    end
) {

    if (!start || !end) {

        return 1;
    }


    const startDate =
        new Date(start);


    const endDate =
        new Date(end);


    const difference =
        endDate - startDate;


    const days =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );


    return Math.max(
        days + 1,
        1
    );
}


function escapeHTML(value) {

    return String(value || "")
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );
}


/* =========================================================
   ESC KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeTripModal();
        }
    }
);