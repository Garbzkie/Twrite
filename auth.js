const currentRole = localStorage.getItem("rentmeRole") || sessionStorage.getItem("rentmeRole");
const isOwner = currentRole === "owner";
const isStudent = currentRole === "student";
const isAuthenticated = isStudent || isOwner;
const ownerRentLink = document.querySelector("#owner-rent-nav");
const ownerRentCallToAction = document.querySelector("#owner-rent-cta");
const loginLink = document.querySelector("#login-nav");
const logoutLink = document.querySelector("#logout-nav");
const ownerOnlyContent = document.querySelector("[data-owner-only]");
const authenticatedContent = document.querySelector("[data-authenticated-only]");
const lodgingLinks = document.querySelectorAll('a[href="findlodging.html"]');
const mobileMenuButton = document.querySelector(".mobile-menu-button");
const primaryNavigation = document.querySelector(".primary-nav");

function closeMobileNavigation() {
    if (!mobileMenuButton || !primaryNavigation) return;
    mobileMenuButton.setAttribute("aria-expanded", "false");
    mobileMenuButton.setAttribute("aria-label", "Open navigation");
    primaryNavigation.classList.remove("is-open");
}

if (mobileMenuButton && primaryNavigation) {
    mobileMenuButton.addEventListener("click", () => {
        const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
        mobileMenuButton.setAttribute("aria-expanded", String(!isOpen));
        mobileMenuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        primaryNavigation.classList.toggle("is-open", !isOpen);
    });

    for (const link of primaryNavigation.querySelectorAll("a")) {
        link.addEventListener("click", closeMobileNavigation);
    }

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".site-header")) closeMobileNavigation();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileNavigation();
            mobileMenuButton.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 680) closeMobileNavigation();
    });
}

if (ownerRentLink) ownerRentLink.hidden = !isOwner;
if (ownerRentCallToAction) ownerRentCallToAction.hidden = !isOwner;
if (loginLink) loginLink.hidden = isAuthenticated;
if (logoutLink) logoutLink.hidden = !isAuthenticated;
if (!isAuthenticated) {
    for (const link of lodgingLinks) {
        link.href = "login.html?account=student&returnTo=findlodging.html";
    }
}

if (logoutLink) {
    logoutLink.addEventListener("click", () => {
        localStorage.removeItem("rentmeRole");
        sessionStorage.removeItem("rentmeRole");
    });
}

if (ownerOnlyContent) {
    if (isOwner) {
        ownerOnlyContent.hidden = false;
    } else {
        window.location.replace("login.html?account=landlord");
    }
}

if (authenticatedContent) {
    if (isAuthenticated) {
        authenticatedContent.hidden = false;
    } else {
        window.location.replace("login.html?account=student&returnTo=findlodging.html");
    }
}
