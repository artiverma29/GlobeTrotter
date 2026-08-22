/* =========================================
   GLOBETROTTER - MY TRIPS
========================================= */


/* -----------------------------------------
   STORAGE
----------------------------------------- */

// Keep this key consistent with create-trip.js
const TRIPS_STORAGE_KEY = "globetrotter_trips";


function getTrips() {
    try {
        const trips = JSON.parse(
            localStorage.getItem(TRIPS_STORAGE_KEY)
        );

        return Array.isArray(trips) ? trips : [];

    } catch (error) {
        console.error("Could not read trips:", error);
        return [];
    }
}


function saveTrips(trips) {
    localStorage.setItem(
        TRIPS_STORAGE_KEY,
        JSON.stringify(trips)
    );
}


/* -----------------------------------------
   ELEMENTS
----------------------------------------- */

const tripsGrid = document.getElementById("tripsGrid");
const emptyState = document.getElementById("emptyState");

const totalTrips = document.getElementById("totalTrips");
const upcomingTrips = document.getElementById("upcomingTrips");
const completedTrips = document.getElementById("completedTrips");
const placesVisited = document.getElementById("placesVisited");

const tripCount = document.getElementById("tripCount");

const searchInput = document.getElementById("searchTrips");
const statusFilter = document.getElementById("statusFilter");
const sortTrips = document.getElementById("sortTrips");


/* -----------------------------------------
   MODAL
----------------------------------------- */

const tripModal = document.getElementById("tripModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalStatus = document.getElementById("modalStatus");
const modalTitle = document.getElementById("modalTitle");
const modalDestination = document.getElementById("modalDestination");
const modalDates = document.getElementById("modalDates");
const modalDuration = document.getElementById("modalDuration");
const modalBudget = document.getElementById("modalBudget");
const modalDescription = document.getElementById("modalDescription");

const deleteTripButton = document.getElementById("deleteTrip");
const openItineraryButton = document.getElementById("openItinerary");


let selectedTripId = null;


/* -----------------------------------------
   HELPERS
----------------------------------------- */

function escapeHTML(value) {

    if (value === null || value === undefined) {
        return "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


function getTripName(trip) {

    return (
        trip.name ||
        trip.title ||
        trip.tripName ||
        trip.destination ||
        "Untitled Trip"
    );
}


function getDestination(trip) {

    return (
        trip.destination ||
        trip.location ||
        trip.city ||
        "Unknown destination"
    );
}


function getStartDate(trip) {

    return (
        trip.startDate ||
        trip.start ||
        trip.date ||
        null
    );
}


function getEndDate(trip) {

    return (
        trip.endDate ||
        trip.end ||
        null
    );
}


function formatDate(date) {

    if (!date) {
        return "Not set";
    }

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return date;
    }

    return parsed.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


function getDuration(trip) {

    if (trip.duration) {
        return `${trip.duration} days`;
    }

    const start = getStartDate(trip);
    const end = getEndDate(trip);

    if (!start || !end) {
        return "Not set";
    }

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (
        Number.isNaN(startDate.getTime()) ||
        Number.isNaN(endDate.getTime())
    ) {
        return "Not set";
    }

    const difference =
        Math.ceil(
            (endDate - startDate) /
            (1000 * 60 * 60 * 24)
        ) + 1;

    return `${difference} days`;
}


function getStatus(trip) {

    if (trip.status) {
        return String(trip.status).toLowerCase();
    }

    const start = getStartDate(trip);
    const end = getEndDate(trip);

    if (!start) {
        return "upcoming";
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startDate = new Date(start);
    startDate.setHours(0, 0, 0, 0);

    if (end) {

        const endDate = new Date(end);
        endDate.setHours(0, 0, 0, 0);

        if (today > endDate) {
            return "completed";
        }

        if (today >= startDate && today <= endDate) {
            return "ongoing";
        }
    }

    if (today < startDate) {
        return "upcoming";
    }

    return "completed";
}


function getImage(trip) {

    return (
        trip.image ||
        trip.imageUrl ||
        trip.coverImage ||
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    );
}


function getBudget(trip) {

    if (
        trip.budget !== undefined &&
        trip.budget !== null &&
        trip.budget !== ""
    ) {
        return trip.currency
            ? `${trip.currency} ${trip.budget}`
            : `₹${trip.budget}`;
    }

    return "Not set";
}


/* -----------------------------------------
   STATISTICS
----------------------------------------- */

function updateStatistics(trips) {

    totalTrips.textContent = trips.length;

    upcomingTrips.textContent =
        trips.filter(
            trip => getStatus(trip) === "upcoming"
        ).length;

    completedTrips.textContent =
        trips.filter(
            trip => getStatus(trip) === "completed"
        ).length;

    const uniquePlaces = new Set(
        trips
            .map(trip => getDestination(trip))
            .filter(Boolean)
            .map(place => place.toLowerCase())
    );

    placesVisited.textContent = uniquePlaces.size;
}


/* -----------------------------------------
   FILTER + SORT
----------------------------------------- */

function getFilteredTrips() {

    let trips = getTrips();

    const searchValue =
        searchInput.value.trim().toLowerCase();

    const selectedStatus =
        statusFilter.value;

    const selectedSort =
        sortTrips.value;


    /* Search */

    if (searchValue) {

        trips = trips.filter(trip => {

            const name =
                getTripName(trip).toLowerCase();

            const destination =
                getDestination(trip).toLowerCase();

            return (
                name.includes(searchValue) ||
                destination.includes(searchValue)
            );
        });
    }


    /* Status */

    if (selectedStatus !== "all") {

        trips = trips.filter(
            trip =>
                getStatus(trip) === selectedStatus
        );
    }


    /* Sorting */

    if (selectedSort === "name") {

        trips.sort((a, b) =>
            getTripName(a).localeCompare(
                getTripName(b)
            )
        );

    } else {

        trips.sort((a, b) => {

            const dateA =
                new Date(
                    getStartDate(a) || 0
                ).getTime();

            const dateB =
                new Date(
                    getStartDate(b) || 0
                ).getTime();

            return selectedSort === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });
    }

    return trips;
}


/* -----------------------------------------
   RENDER TRIPS
----------------------------------------- */

function renderTrips() {

    const allTrips = getTrips();

    updateStatistics(allTrips);

    const trips = getFilteredTrips();

    tripCount.textContent =
        `${trips.length} ${trips.length === 1 ? "trip" : "trips"}`;


    tripsGrid.innerHTML = "";


    if (trips.length === 0) {

        tripsGrid.style.display = "none";
        emptyState.style.display = "block";

        return;
    }


    tripsGrid.style.display = "grid";
    emptyState.style.display = "none";


    trips.forEach(trip => {

        const status = getStatus(trip);

        const card = document.createElement("article");

        card.className = "trip-card";

        card.innerHTML = `
            <div
                class="trip-image"
                style="background-image: url('${getImage(trip)}')"
            >
                <span class="trip-status">
                    ${escapeHTML(status.toUpperCase())}
                </span>
            </div>

            <div class="trip-content">

                <h3>
                    ${escapeHTML(getTripName(trip))}
                </h3>

                <p class="trip-location">
                    ${escapeHTML(getDestination(trip))}
                </p>

                <div class="trip-meta">

                    <div>
                        <span>DATE</span>
                        <strong>
                            ${escapeHTML(
                                formatDate(
                                    getStartDate(trip)
                                )
                            )}
                        </strong>
                    </div>

                    <div>
                        <span>DURATION</span>
                        <strong>
                            ${escapeHTML(
                                getDuration(trip)
                            )}
                        </strong>
                    </div>

                </div>

                <button
                    class="view-trip-btn"
                    data-trip-id="${escapeHTML(
                        trip.id || ""
                    )}"
                >
                    View Trip
                </button>

            </div>
        `;


        const button =
            card.querySelector(".view-trip-btn");

        button.addEventListener(
            "click",
            () => openTripModal(trip)
        );


        tripsGrid.appendChild(card);
    });
}


/* -----------------------------------------
   OPEN MODAL
----------------------------------------- */

function openTripModal(trip) {

    selectedTripId = trip.id;

    const status = getStatus(trip);

    modalImage.style.backgroundImage =
        `url('${getImage(trip)}')`;

    modalStatus.textContent =
        status.toUpperCase();

    modalTitle.textContent =
        getTripName(trip);

    modalDestination.textContent =
        getDestination(trip);

    const start = getStartDate(trip);
    const end = getEndDate(trip);

    if (start && end) {

        modalDates.textContent =
            `${formatDate(start)} – ${formatDate(end)}`;

    } else {

        modalDates.textContent =
            formatDate(start);
    }

    modalDuration.textContent =
        getDuration(trip);

    modalBudget.textContent =
        getBudget(trip);

    modalDescription.textContent =
        trip.description ||
        trip.notes ||
        "No description available.";


    tripModal.classList.add("show");

    document.body.style.overflow = "hidden";
}


/* -----------------------------------------
   CLOSE MODAL
----------------------------------------- */

function closeTripModal() {

    tripModal.classList.remove("show");

    document.body.style.overflow = "";

    selectedTripId = null;
}


closeModal.addEventListener(
    "click",
    closeTripModal
);


tripModal.addEventListener(
    "click",
    event => {

        if (event.target === tripModal) {
            closeTripModal();
        }
    }
);


/* -----------------------------------------
   DELETE TRIP
----------------------------------------- */

deleteTripButton.addEventListener(
    "click",
    () => {

        if (!selectedTripId) {
            return;
        }


        const confirmed =
            confirm(
                "Are you sure you want to delete this trip?"
            );


        if (!confirmed) {
            return;
        }


        const trips = getTrips();

        const updatedTrips =
            trips.filter(
                trip =>
                    String(trip.id) !==
                    String(selectedTripId)
            );


        saveTrips(updatedTrips);

        closeTripModal();

        renderTrips();
    }
);


/* -----------------------------------------
   ITINERARY
----------------------------------------- */

openItineraryButton.addEventListener(
    "click",
    () => {

        if (!selectedTripId) {
            return;
        }


        localStorage.setItem(
            "selectedTripId",
            selectedTripId
        );


        window.location.href =
            "itinerary.html";
    }
);


/* -----------------------------------------
   SEARCH / FILTER
----------------------------------------- */

searchInput.addEventListener(
    "input",
    renderTrips
);

statusFilter.addEventListener(
    "change",
    renderTrips
);

sortTrips.addEventListener(
    "change",
    renderTrips
);


/* -----------------------------------------
   PROFILE
----------------------------------------- */

const profileInitial =
    document.getElementById("profileInitial");


function loadProfileInitial() {

    let user = null;

    try {

        user = JSON.parse(
            localStorage.getItem("user")
        );

    } catch (error) {
        console.log("No user data found.");
    }


    if (!user) {
        return;
    }


    const name =
        user.name ||
        user.fullName ||
        user.username ||
        "User";


    profileInitial.textContent =
        name.charAt(0).toUpperCase();
}


loadProfileInitial();


/* -----------------------------------------
   INITIAL LOAD
----------------------------------------- */

renderTrips();