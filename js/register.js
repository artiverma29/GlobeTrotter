/* ==========================================================
   GLOBETROTTER
   REGISTRATION SCREEN
   VANILLA JAVASCRIPT
========================================================== */


/* ==========================================================
   DOM ELEMENTS
========================================================== */


/* Registration form */

const registrationForm =
    document.getElementById(
        "registrationForm"
    );


/* Profile photo */

const profilePhoto =
    document.getElementById(
        "profilePhoto"
    );


const photoButton =
    document.getElementById(
        "photoButton"
    );


const photoPreview =
    document.getElementById(
        "photoPreview"
    );


const photoPlaceholder =
    document.getElementById(
        "photoPlaceholder"
    );


const photoError =
    document.getElementById(
        "photoError"
    );


/* Name */

const firstName =
    document.getElementById(
        "firstName"
    );


const lastName =
    document.getElementById(
        "lastName"
    );


/* Contact */

const email =
    document.getElementById(
        "email"
    );


const phone =
    document.getElementById(
        "phone"
    );


/* Location */

const city =
    document.getElementById(
        "city"
    );


const country =
    document.getElementById(
        "country"
    );


/* Password */

const password =
    document.getElementById(
        "password"
    );


const confirmPassword =
    document.getElementById(
        "confirmPassword"
    );


/* Additional information */

const additionalInfo =
    document.getElementById(
        "additionalInfo"
    );


const characterCount =
    document.getElementById(
        "characterCount"
    );


/* Terms */

const terms =
    document.getElementById(
        "terms"
    );


/* Buttons */

const registerUserButton =
    document.getElementById(
        "registerUserButton"
    );


const registerButtonText =
    document.getElementById(
        "registerButtonText"
    );


const registerLoader =
    document.getElementById(
        "registerLoader"
    );


const backToLogin =
    document.getElementById(
        "backToLogin"
    );


const loginLink =
    document.getElementById(
        "loginLink"
    );


/* Password toggle buttons */

const togglePassword =
    document.getElementById(
        "togglePassword"
    );


const toggleConfirmPassword =
    document.getElementById(
        "toggleConfirmPassword"
    );


/* Form message */

const formMessage =
    document.getElementById(
        "formMessage"
    );


/* Success modal */

const successModal =
    document.getElementById(
        "successModal"
    );


const continueButton =
    document.getElementById(
        "continueButton"
    );


/* ==========================================================
   APPLICATION STATE
========================================================== */

const registrationState = {

    loading: false,

    profileImage: null

};


/* ==========================================================
   INITIALIZATION
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    initializeRegistration
);


function initializeRegistration() {

    setupRegistrationEvents();

    updateCharacterCount();

}


/* ==========================================================
   EVENT LISTENERS
========================================================== */

function setupRegistrationEvents() {


    /* -----------------------------------------------
       Registration form
    ------------------------------------------------ */

    registrationForm.addEventListener(
        "submit",
        handleRegistration
    );


    /* -----------------------------------------------
       Profile photo
    ------------------------------------------------ */

    photoButton.addEventListener(
        "click",
        function () {

            profilePhoto.click();

        }
    );


    profilePhoto.addEventListener(
        "change",
        handlePhotoUpload
    );


    /* -----------------------------------------------
       Password
    ------------------------------------------------ */

    togglePassword.addEventListener(
        "click",
        function () {

            togglePasswordVisibility(
                password,
                togglePassword
            );

        }
    );


    toggleConfirmPassword.addEventListener(
        "click",
        function () {

            togglePasswordVisibility(
                confirmPassword,
                toggleConfirmPassword
            );

        }
    );


    /* -----------------------------------------------
       Additional information
    ------------------------------------------------ */

    additionalInfo.addEventListener(
        "input",
        updateCharacterCount
    );


    /* -----------------------------------------------
       Inputs
    ------------------------------------------------ */

    firstName.addEventListener(
        "input",
        function () {

            clearInputError(
                firstName,
                "firstNameError"
            );

        }
    );


    lastName.addEventListener(
        "input",
        function () {

            clearInputError(
                lastName,
                "lastNameError"
            );

        }
    );


    email.addEventListener(
        "input",
        function () {

            clearInputError(
                email,
                "emailError"
            );

        }
    );


    phone.addEventListener(
        "input",
        function () {

            clearInputError(
                phone,
                "phoneError"
            );

        }
    );


    city.addEventListener(
        "input",
        function () {

            clearInputError(
                city,
                "cityError"
            );

        }
    );


    country.addEventListener(
        "change",
        function () {

            clearInputError(
                country,
                "countryError"
            );

        }
    );


    password.addEventListener(
        "input",
        function () {

            clearInputError(
                password,
                "passwordError"
            );

        }
    );


    confirmPassword.addEventListener(
        "input",
        function () {

            clearInputError(
                confirmPassword,
                "confirmPasswordError"
            );

        }
    );


    additionalInfo.addEventListener(
        "input",
        function () {

            clearInputError(
                additionalInfo,
                "additionalInfoError"
            );

        }
    );


    terms.addEventListener(
        "change",
        function () {

            clearTermsError();

        }
    );


    /* -----------------------------------------------
       Navigation
    ------------------------------------------------ */

    backToLogin.addEventListener(
        "click",
        goToLogin
    );


    loginLink.addEventListener(
        "click",
        goToLogin
    );


    /* -----------------------------------------------
       Continue
    ------------------------------------------------ */

    continueButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );

}


/* ==========================================================
   PHOTO UPLOAD
========================================================== */

function handlePhotoUpload(event) {

    const file =
        event.target.files[0];


    clearPhotoError();


    if (!file) {

        return;

    }


    /* -----------------------------------------------
       Validate file type
    ------------------------------------------------ */

    const allowedTypes = [

        "image/jpeg",

        "image/png",

        "image/webp"

    ];


    if (
        !allowedTypes.includes(
            file.type
        )
    ) {

        showPhotoError(
            "Please upload a JPG, PNG or WEBP image."
        );


        profilePhoto.value = "";

        return;

    }


    /* -----------------------------------------------
       Validate file size
    ------------------------------------------------ */

    const maxSize =
        5 * 1024 * 1024;


    if (
        file.size > maxSize
    ) {

        showPhotoError(
            "Profile photo must be smaller than 5 MB."
        );


        profilePhoto.value = "";

        return;

    }


    /* -----------------------------------------------
       Read image
    ------------------------------------------------ */

    const reader =
        new FileReader();


    reader.onload =
        function (readerEvent) {

            registrationState.profileImage =
                readerEvent.target.result;


            photoPreview.src =
                readerEvent.target.result;


            photoPreview.classList.remove(
                "hidden"
            );


            photoPlaceholder.classList.add(
                "hidden"
            );

        };


    reader.onerror =
        function () {

            showPhotoError(
                "Unable to read the selected image."
            );

        };


    reader.readAsDataURL(file);

}


/* ==========================================================
   PHOTO ERROR
========================================================== */

function showPhotoError(
    message
) {

    photoError.textContent =
        message;


    photoButton.style.borderColor =
        "#ff7070";

}


/* ==========================================================
   CLEAR PHOTO ERROR
========================================================== */

function clearPhotoError() {

    photoError.textContent =
        "";


    photoButton.style.borderColor =
        "";

}


/* ==========================================================
   PASSWORD VISIBILITY
========================================================== */

function togglePasswordVisibility(
    input,
    button
) {

    if (
        input.type === "password"
    ) {

        input.type =
            "text";


        button.textContent =
            "Hide";

    }

    else {

        input.type =
            "password";


        button.textContent =
            "Show";

    }

}


/* ==========================================================
   CHARACTER COUNT
========================================================== */

function updateCharacterCount() {

    const length =
        additionalInfo.value.length;


    characterCount.textContent =
        `${length} / 500`;


    if (
        length >= 450
    ) {

        characterCount.style.color =
            "#d6a85f";

    }

    else {

        characterCount.style.color =
            "";

    }

}


/* ==========================================================
   REGISTRATION
========================================================== */

async function handleRegistration(
    event
) {

    event.preventDefault();


    if (
        registrationState.loading
    ) {

        return;

    }


    clearAllErrors();

    clearFormMessage();


    /* -----------------------------------------------
       Get values
    ------------------------------------------------ */

    const formData = {

        firstName:
            firstName.value.trim(),

        lastName:
            lastName.value.trim(),

        email:
            email.value.trim(),

        phone:
            phone.value.trim(),

        city:
            city.value.trim(),

        country:
            country.value,

        password:
            password.value,

        confirmPassword:
            confirmPassword.value,

        additionalInfo:
            additionalInfo.value.trim(),

        termsAccepted:
            terms.checked,

        profileImage:
            registrationState.profileImage

    };


    /* -----------------------------------------------
       Validate
    ------------------------------------------------ */

    const validation =
        validateRegistration(
            formData
        );


    if (
        !validation.valid
    ) {

        showFormMessage(
            "Please fix the highlighted fields.",
            "error"
        );


        return;

    }


    /* -----------------------------------------------
       Loading
    ------------------------------------------------ */

    setLoadingState(
        true
    );


    /*
        ==================================================
        DEMO REGISTRATION

        There is currently no backend.

        We simulate the registration process.

        Later this will become a real API/database call.
        ==================================================
    */

    await wait(1200);


    /* -----------------------------------------------
       Save user
    ------------------------------------------------ */

    saveUser(
        formData
    );


    setLoadingState(
        false
    );


    showSuccessModal();

}


/* ==========================================================
   VALIDATION
========================================================== */

function validateRegistration(
    data
) {

    let valid = true;


    /* -----------------------------------------------
       FIRST NAME
    ------------------------------------------------ */

    if (
        !data.firstName
    ) {

        showInputError(
            firstName,
            "firstNameError",
            "First name is required."
        );


        valid = false;

    }

    else if (
        data.firstName.length < 2
    ) {

        showInputError(
            firstName,
            "firstNameError",
            "First name must contain at least 2 characters."
        );


        valid = false;

    }


    /* -----------------------------------------------
       LAST NAME
    ------------------------------------------------ */

    if (
        !data.lastName
    ) {

        showInputError(
            lastName,
            "lastNameError",
            "Last name is required."
        );


        valid = false;

    }

    else if (
        data.lastName.length < 2
    ) {

        showInputError(
            lastName,
            "lastNameError",
            "Last name must contain at least 2 characters."
        );


        valid = false;

    }


    /* -----------------------------------------------
       EMAIL
    ------------------------------------------------ */

    if (
        !data.email
    ) {

        showInputError(
            email,
            "emailError",
            "Email address is required."
        );


        valid = false;

    }

    else if (
        !isValidEmail(data.email)
    ) {

        showInputError(
            email,
            "emailError",
            "Please enter a valid email address."
        );


        valid = false;

    }


    /* -----------------------------------------------
       PHONE
    ------------------------------------------------ */

    if (
        !data.phone
    ) {

        showInputError(
            phone,
            "phoneError",
            "Phone number is required."
        );


        valid = false;

    }

    else if (
        !isValidPhone(data.phone)
    ) {

        showInputError(
            phone,
            "phoneError",
            "Please enter a valid phone number."
        );


        valid = false;

    }


    /* -----------------------------------------------
       CITY
    ------------------------------------------------ */

    if (
        !data.city
    ) {

        showInputError(
            city,
            "cityError",
            "City is required."
        );


        valid = false;

    }


    /* -----------------------------------------------
       COUNTRY
    ------------------------------------------------ */

    if (
        !data.country
    ) {

        showInputError(
            country,
            "countryError",
            "Please select your country."
        );


        valid = false;

    }


    /* -----------------------------------------------
       PASSWORD
    ------------------------------------------------ */

    if (
        !data.password
    ) {

        showInputError(
            password,
            "passwordError",
            "Password is required."
        );


        valid = false;

    }

    else if (
        data.password.length < 8
    ) {

        showInputError(
            password,
            "passwordError",
            "Password must contain at least 8 characters."
        );


        valid = false;

    }

    else if (
        !hasStrongPassword(
            data.password
        )
    ) {

        showInputError(
            password,
            "passwordError",
            "Use uppercase, lowercase and a number."
        );


        valid = false;

    }


    /* -----------------------------------------------
       CONFIRM PASSWORD
    ------------------------------------------------ */

    if (
        !data.confirmPassword
    ) {

        showInputError(
            confirmPassword,
            "confirmPasswordError",
            "Please confirm your password."
        );


        valid = false;

    }

    else if (
        data.password !==
        data.confirmPassword
    ) {

        showInputError(
            confirmPassword,
            "confirmPasswordError",
            "Passwords do not match."
        );


        valid = false;

    }


    /* -----------------------------------------------
       ADDITIONAL INFO
    ------------------------------------------------ */

    if (
        data.additionalInfo.length > 500
    ) {

        showInputError(
            additionalInfo,
            "additionalInfoError",
            "Maximum 500 characters allowed."
        );


        valid = false;

    }


    /* -----------------------------------------------
       TERMS
    ------------------------------------------------ */

    if (
        !data.termsAccepted
    ) {

        const termsError =
            document.getElementById(
                "termsError"
            );


        termsError.textContent =
            "You must accept the Terms & Conditions.";


        valid = false;

    }


    return {
        valid
    };

}


/* ==========================================================
   EMAIL VALIDATION
========================================================== */

function isValidEmail(
    email
) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return pattern.test(
        email
    );

}


/* ==========================================================
   PHONE VALIDATION
========================================================== */

function isValidPhone(
    phoneNumber
) {

    /*
        Allows:

        +91 9876543210
        9876543210
        +1 555 123 4567
        555-123-4567

        We only require a reasonable
        number of digits.
    */

    const digits =
        phoneNumber.replace(
            /\D/g,
            ""
        );


    return (
        digits.length >= 7 &&
        digits.length <= 15
    );

}


/* ==========================================================
   PASSWORD STRENGTH
========================================================== */

function hasStrongPassword(
    passwordValue
) {

    const hasUppercase =
        /[A-Z]/.test(
            passwordValue
        );


    const hasLowercase =
        /[a-z]/.test(
            passwordValue
        );


    const hasNumber =
        /[0-9]/.test(
            passwordValue
        );


    return (
        hasUppercase &&
        hasLowercase &&
        hasNumber
    );

}


/* ==========================================================
   SHOW INPUT ERROR
========================================================== */

function showInputError(
    input,
    errorId,
    message
) {

    input.classList.add(
        "invalid"
    );


    const errorElement =
        document.getElementById(
            errorId
        );


    errorElement.textContent =
        message;

}


/* ==========================================================
   CLEAR INPUT ERROR
========================================================== */

function clearInputError(
    input,
    errorId
) {

    input.classList.remove(
        "invalid"
    );


    const errorElement =
        document.getElementById(
            errorId
        );


    errorElement.textContent =
        "";

}


/* ==========================================================
   CLEAR TERMS ERROR
========================================================== */

function clearTermsError() {

    const termsError =
        document.getElementById(
            "termsError"
        );


    termsError.textContent =
        "";

}


/* ==========================================================
   CLEAR ALL ERRORS
========================================================== */

function clearAllErrors() {

    const fields = [

        [firstName, "firstNameError"],

        [lastName, "lastNameError"],

        [email, "emailError"],

        [phone, "phoneError"],

        [city, "cityError"],

        [country, "countryError"],

        [password, "passwordError"],

        [
            confirmPassword,
            "confirmPasswordError"
        ],

        [
            additionalInfo,
            "additionalInfoError"
        ]

    ];


    fields.forEach(
        function ([input, errorId]) {

            clearInputError(
                input,
                errorId
            );

        }
    );


    clearTermsError();

    clearPhotoError();

}


/* ==========================================================
   FORM MESSAGE
========================================================== */

function showFormMessage(
    message,
    type
) {

    formMessage.textContent =
        message;


    formMessage.className =
        `form-message ${type}`;

}


/* ==========================================================
   CLEAR FORM MESSAGE
========================================================== */

function clearFormMessage() {

    formMessage.textContent =
        "";

    formMessage.className =
        "form-message";

}


/* ==========================================================
   LOADING STATE
========================================================== */

function setLoadingState(
    loading
) {

    registrationState.loading =
        loading;


    registerUserButton.disabled =
        loading;


    if (loading) {

        registerButtonText.classList.add(
            "hidden"
        );


        registerLoader.classList.remove(
            "hidden"
        );

    }

    else {

        registerButtonText.classList.remove(
            "hidden"
        );


        registerLoader.classList.add(
            "hidden"
        );

    }

}


/* ==========================================================
   SAVE USER
========================================================== */

function saveUser(
    userData
) {

    /*
        We don't save the password.

        This is only local demo storage.

        A real application should NEVER
        store plaintext passwords in localStorage.
    */

    const user = {

        id:
            generateUserId(),

        firstName:
            userData.firstName,

        lastName:
            userData.lastName,

        email:
            userData.email,

        phone:
            userData.phone,

        city:
            userData.city,

        country:
            userData.country,

        additionalInfo:
            userData.additionalInfo,

        profileImage:
            userData.profileImage,

        createdAt:
            new Date().toISOString()

    };


    /*
        Save registered user.
    */

    localStorage.setItem(
        "globetrotter_user",
        JSON.stringify(user)
    );


    /*
        Save a lightweight login-ready record.

        Again, no password is stored.
    */

    localStorage.setItem(
        "globetrotter_registered_email",
        user.email
    );


    console.log(
        "User registered:",
        user
    );

}


/* ==========================================================
   GENERATE USER ID
========================================================== */

function generateUserId() {

    return (
        "user_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


/* ==========================================================
   SUCCESS MODAL
========================================================== */

function showSuccessModal() {

    successModal.classList.remove(
        "hidden"
    );


    document.body.style.overflow =
        "hidden";

}


/* ==========================================================
   GO TO LOGIN
========================================================== */

function goToLogin() {

    window.location.href =
        "index.html";

}


/* ==========================================================
   WAIT
========================================================== */

function wait(
    milliseconds
) {

    return new Promise(
        function (resolve) {

            setTimeout(
                resolve,
                milliseconds
            );

        }
    );

}


/* ==========================================================
   KEYBOARD SHORTCUT
========================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            !successModal.classList.contains(
                "hidden"
            )
        ) {

            successModal.classList.add(
                "hidden"
            );

            document.body.style.overflow =
                "";

        }

    }
);


/* ==========================================================
   DEBUG
========================================================== */

console.log(
    "GlobeTrotter Registration Screen loaded."
);