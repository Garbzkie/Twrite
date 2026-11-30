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
    const mobileMoreButton = document.querySelector("#mobile-more-button");
    if (mobileMoreButton) {
        mobileMoreButton.addEventListener("click", () => mobileMenuButton.click());
    }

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
        if (!event.target.closest(".site-header, #mobile-more-button")) closeMobileNavigation();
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

const existingBottomNavigation = document.querySelector(".mobile-bottom-nav");
if (!existingBottomNavigation) {
    const bottomNavigation = document.createElement("nav");
    bottomNavigation.className = "mobile-bottom-nav";
    bottomNavigation.setAttribute("aria-label", "Mobile quick navigation");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const bottomLinks = [
        {
            label: "Home",
            href: "index.html",
            active: currentPage === "index.html",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2 12 4l9 7.2"/><path d="M5.5 9.8V20h13V9.8M9.5 20v-6h5v6"/></svg>'
        },
        {
            label: "Find",
            href: "findlodging.html",
            active: currentPage === "findlodging.html",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m14.5 14.5 5 5"/></svg>'
        },
        {
            label: "About",
            href: "aboutus.html",
            active: currentPage === "aboutus.html",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7.3v.2"/></svg>'
        }
    ];

    bottomNavigation.innerHTML = bottomLinks.map((item) => `
        <a class="mobile-bottom-link${item.active ? " is-active" : ""}" href="${item.href}"${item.active ? ' aria-current="page"' : ""}>
            ${item.icon}
            <span>${item.label}</span>
        </a>
    `).join("");

    if (mobileMenuButton) {
        const moreButton = document.createElement("button");
        moreButton.className = "mobile-bottom-link";
        moreButton.type = "button";
        moreButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg><span>Menu</span>';
        moreButton.addEventListener("click", () => mobileMenuButton.click());
        bottomNavigation.appendChild(moreButton);
    }

    document.body.appendChild(bottomNavigation);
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
