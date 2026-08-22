/* ==========================================================
   GLOBETROTTER
   LOGIN SCREEN
   VANILLA JAVASCRIPT
========================================================== */


/* ==========================================================
   DOM ELEMENTS
========================================================== */

const loginForm =
    document.getElementById("loginForm");


const usernameInput =
    document.getElementById("username");


const passwordInput =
    document.getElementById("password");


const rememberMe =
    document.getElementById("rememberMe");


const loginButton =
    document.getElementById("loginButton");


const loginButtonText =
    document.getElementById("loginButtonText");


const loginLoader =
    document.getElementById("loginLoader");


const togglePassword =
    document.getElementById("togglePassword");


const eyeIcon =
    document.getElementById("eyeIcon");


const forgotPassword =
    document.getElementById("forgotPassword");


const registerButton =
    document.getElementById("registerButton");


const usernameError =
    document.getElementById("usernameError");


const passwordError =
    document.getElementById("passwordError");


const formMessage =
    document.getElementById("formMessage");


/* ==========================================================
   MODAL ELEMENTS
========================================================== */

const forgotModal =
    document.getElementById("forgotModal");


const closeModal =
    document.getElementById("closeModal");


const forgotForm =
    document.getElementById("forgotForm");


const resetEmail =
    document.getElementById("resetEmail");


const resetEmailError =
    document.getElementById("resetEmailError");


/* ==========================================================
   APPLICATION STATE
========================================================== */

const appState = {

    isLoading: false,

    passwordVisible: false,

    rememberUser: false

};


/* ==========================================================
   INITIALIZATION
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);


function initializeApp() {

    loadRememberedUser();

    setupEventListeners();

}


/* ==========================================================
   EVENT LISTENERS
========================================================== */

function setupEventListeners() {

    /* Login form */

    loginForm.addEventListener(
        "submit",
        handleLogin
    );


    /* Username input */

    usernameInput.addEventListener(
        "input",
        handleUsernameInput
    );


    /* Password input */

    passwordInput.addEventListener(
        "input",
        handlePasswordInput
    );


    /* Password visibility */

    togglePassword.addEventListener(
        "click",
        togglePasswordVisibility
    );


    /* Forgot password */

    forgotPassword.addEventListener(
        "click",
        openForgotPasswordModal
    );


    /* Close modal */

    closeModal.addEventListener(
        "click",
        closeForgotPasswordModal
    );


    /* Forgot password form */

    forgotForm.addEventListener(
        "submit",
        handleForgotPassword
    );


    /* Registration */

    registerButton.addEventListener(
        "click",
        handleRegistration
    );


    /* Click outside modal */

    forgotModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === forgotModal
            ) {

                closeForgotPasswordModal();

            }

        }
    );


    /* Escape key */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                !forgotModal.classList.contains("hidden")
            ) {

                closeForgotPasswordModal();

            }

        }
    );

}


/* ==========================================================
   USERNAME INPUT
========================================================== */

function handleUsernameInput() {

    clearFieldError(
        usernameInput,
        usernameError
    );


    clearFormMessage();

}


/* ==========================================================
   PASSWORD INPUT
========================================================== */

function handlePasswordInput() {

    clearFieldError(
        passwordInput,
        passwordError
    );


    clearFormMessage();

}


/* ==========================================================
   PASSWORD VISIBILITY
========================================================== */

function togglePasswordVisibility() {

    appState.passwordVisible =
        !appState.passwordVisible;


    if (
        appState.passwordVisible
    ) {

        passwordInput.type =
            "text";


        togglePassword.setAttribute(
            "aria-label",
            "Hide password"
        );


        eyeIcon.innerHTML = `
            <path
                d="M3 3l18 18"
            />

            <path
                d="M10.6 10.6
                a2 2 0 0 0 2.8 2.8"
            />

            <path
                d="M9.9 4.2
                A10.6 10.6 0 0 1 12 4
                c6.5 0 10 8 10 8
                a18.4 18.4 0 0 1-3.1 4.2"
            />

            <path
                d="M6.1 6.1
                C3.4 8 2 12 2 12
                s3.5 8 10 8
                c1.4 0 2.6-.3 3.7-.8"
            />
        `;

    }

    else {

        passwordInput.type =
            "password";


        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );


        eyeIcon.innerHTML = `
            <path
                d="M2 12s3.5-6 10-6
                10 6 10 6-3.5 6-10 6
                S2 12 2 12Z"
            />

            <circle
                cx="12"
                cy="12"
                r="3"
            />
        `;

    }

}


/* ==========================================================
   LOGIN
========================================================== */

async function handleLogin(event) {

    event.preventDefault();


    if (appState.isLoading) {

        return;

    }


    clearAllErrors();

    clearFormMessage();


    const username =
        usernameInput.value.trim();


    const password =
        passwordInput.value;


    const validation =
        validateLogin(
            username,
            password
        );


    if (!validation.valid) {

        return;

    }


    setLoadingState(true);


    /*
        ------------------------------------------------------
        DEMO LOGIN

        At this stage there is no backend.

        Later we will replace this section with:

        fetch("/api/login", {
            method: "POST",
            ...
        });

        or a database such as Supabase.

        For now, we simulate a network request.
        ------------------------------------------------------
    */


    await wait(1000);


    /*
        Store username locally.

        This allows later screens to know
        which demo user is currently logged in.
    */

    saveLoginSession(username);


    setLoadingState(false);


    showFormMessage(
        "Login successful. Dashboard is coming in Step 3.",
        "success"
    );


    /*
        We are intentionally NOT redirecting yet.

        When Screen 3 is implemented, this will become:

        window.location.href = "dashboard.html";
    */

}


/* ==========================================================
   LOGIN VALIDATION
========================================================== */

function validateLogin(
    username,
    password
) {

    let valid = true;


    /* -----------------------------------------------
       USERNAME
    ------------------------------------------------ */

    if (!username) {

        showFieldError(
            usernameInput,
            usernameError,
            "Username is required."
        );

        valid = false;

    }

    else if (
        username.length < 3
    ) {

        showFieldError(
            usernameInput,
            usernameError,
            "Username must contain at least 3 characters."
        );

        valid = false;

    }


    /* -----------------------------------------------
       PASSWORD
    ------------------------------------------------ */

    if (!password) {

        showFieldError(
            passwordInput,
            passwordError,
            "Password is required."
        );

        valid = false;

    }

    else if (
        password.length < 6
    ) {

        showFieldError(
            passwordInput,
            passwordError,
            "Password must contain at least 6 characters."
        );

        valid = false;

    }


    return {
        valid
    };

}


/* ==========================================================
   FIELD ERROR
========================================================== */

function showFieldError(
    input,
    errorElement,
    message
) {

    input.classList.add(
        "invalid"
    );


    errorElement.textContent =
        message;

}


/* ==========================================================
   CLEAR FIELD ERROR
========================================================== */

function clearFieldError(
    input,
    errorElement
) {

    input.classList.remove(
        "invalid"
    );


    errorElement.textContent =
        "";

}


/* ==========================================================
   CLEAR ALL ERRORS
========================================================== */

function clearAllErrors() {

    clearFieldError(
        usernameInput,
        usernameError
    );


    clearFieldError(
        passwordInput,
        passwordError
    );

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

    appState.isLoading =
        loading;


    loginButton.disabled =
        loading;


    if (loading) {

        loginButtonText.classList.add(
            "hidden"
        );


        loginLoader.classList.remove(
            "hidden"
        );

    }

    else {

        loginButtonText.classList.remove(
            "hidden"
        );


        loginLoader.classList.add(
            "hidden"
        );

    }

}


/* ==========================================================
   SAVE LOGIN SESSION
========================================================== */

function saveLoginSession(
    username
) {

    const session = {

        username: username,

        loginTime:
            new Date().toISOString()

    };


    /*
        Remember me:

        localStorage
        = survives browser restart.

        sessionStorage
        = removed when browser tab/session ends.
    */

    if (
        rememberMe.checked
    ) {

        localStorage.setItem(
            "globetrotter_session",
            JSON.stringify(session)
        );

    }

    else {

        sessionStorage.setItem(
            "globetrotter_session",
            JSON.stringify(session)
        );

    }

}


/* ==========================================================
   LOAD REMEMBERED USER
========================================================== */

function loadRememberedUser() {

    const storedSession =
        localStorage.getItem(
            "globetrotter_session"
        );


    if (!storedSession) {

        return;

    }


    try {

        const session =
            JSON.parse(
                storedSession
            );


        if (
            session.username
        ) {

            usernameInput.value =
                session.username;


            rememberMe.checked =
                true;

        }

    }

    catch (error) {

        console.error(
            "Could not load saved session:",
            error
        );


        localStorage.removeItem(
            "globetrotter_session"
        );

    }

}


/* ==========================================================
   FORGOT PASSWORD MODAL
========================================================== */

function openForgotPasswordModal() {

    forgotModal.classList.remove(
        "hidden"
    );


    document.body.style.overflow =
        "hidden";


    setTimeout(
        function () {

            resetEmail.focus();

        },
        100
    );

}


/* ==========================================================
   CLOSE FORGOT PASSWORD MODAL
========================================================== */

function closeForgotPasswordModal() {

    forgotModal.classList.add(
        "hidden"
    );


    document.body.style.overflow =
        "";


    resetEmail.value =
        "";


    resetEmailError.textContent =
        "";

}


/* ==========================================================
   FORGOT PASSWORD
========================================================== */

async function handleForgotPassword(
    event
) {

    event.preventDefault();


    const email =
        resetEmail.value.trim();


    resetEmailError.textContent =
        "";


    resetEmail.classList.remove(
        "invalid"
    );


    if (!email) {

        resetEmailError.textContent =
            "Email address is required.";


        resetEmail.classList.add(
            "invalid"
        );


        return;

    }


    if (!isValidEmail(email)) {

        resetEmailError.textContent =
            "Please enter a valid email address.";


        resetEmail.classList.add(
            "invalid"
        );


        return;

    }


    /*
        This is currently only a demonstration.

        Later this will connect to
        the authentication backend.
    */

    await wait(800);


    alert(
        `Password reset instructions would be sent to ${email}.`
    );


    closeForgotPasswordModal();

}


/* ==========================================================
   EMAIL VALIDATION
========================================================== */

function isValidEmail(
    email
) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(
        email
    );

}


/* ==========================================================
   REGISTRATION BUTTON
========================================================== */

function handleRegistration() {

    window.location.href =
        "register.html";

}


/* ==========================================================
   UTILITY: WAIT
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
   KEYBOARD SHORTCUTS
========================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        /*
            Ctrl/Cmd + Enter
            submits the login form.
        */

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key === "Enter"
        ) {

            loginForm.requestSubmit();

        }

    }
);


/* ==========================================================
   DEBUG INFORMATION
========================================================== */

console.log(
    "GlobeTrotter Login Screen loaded successfully."
);