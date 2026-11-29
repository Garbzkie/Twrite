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
