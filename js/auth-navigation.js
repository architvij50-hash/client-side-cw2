
/*
 * C2R Shared Account Navigation
 * Controls navigation according to login status.
 */

document.addEventListener("DOMContentLoaded", function () {

    const navList = document.querySelector(".navbar .navbar-nav");

    if (!navList) return;

    // Account links that will be dynamically updated
    const accountPages = [
        "login.html",
        "register.html",
        "dashboard.html",
        "booking-history.html",
        "rewards.html",
        "profile.html"
    ];

    // Remove existing account links to prevent duplicates
    Array.from(navList.querySelectorAll("li")).forEach(function (item) {

        const link = item.querySelector("a[href]");

        if (!link) return;

        const href = link.getAttribute("href").split("?")[0];

        if (accountPages.includes(href)) {
            item.remove();
        }

    });

    // Read current user session
    let currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("c2rCurrentUser") || "null"
        );
    } catch (error) {
        currentUser = null;
    }

    const isLoggedIn =
        localStorage.getItem("c2rLoggedIn") === "true" &&
        currentUser &&
        currentUser.email;

    // Function to create navigation links
    function addNavItem(label, href, classes) {

        const li = document.createElement("li");

        li.className = "nav-item ms-lg-2 mt-2 mt-lg-0";

        const a = document.createElement("a");

        a.className = classes || "nav-link";
        a.href = href;
        a.textContent = label;

        li.appendChild(a);
        navList.appendChild(li);

        return a;
    }

    if (isLoggedIn) {

        // Logged-in navigation
        addNavItem("Dashboard", "dashboard.html", "nav-link");

        addNavItem("My Bookings", "booking-history.html", "nav-link");

        addNavItem("Rewards", "rewards.html", "nav-link");

        const logoutLink = addNavItem(
            "Logout",
            "#",
            "btn btn-outline-custom"
        );

        logoutLink.addEventListener("click", function (event) {

            event.preventDefault();

            localStorage.removeItem("c2rCurrentUser");
            localStorage.removeItem("c2rLoggedIn");
            localStorage.removeItem("c2rRememberMe");

            window.location.href = "index.html";

        });

    } else {

        // Logged-out navigation
        addNavItem("Login", "login.html", "btn btn-outline-custom");

        addNavItem("Get Started", "register.html", "btn btn-primary-custom");

    }

});
