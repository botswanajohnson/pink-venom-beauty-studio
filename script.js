
/* Pink Venom Beauty Studio */
/* Assignment 5 - Mini Single-Page App */

// Get the main parts of the website
const app = document.getElementById("app");
const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");

// Keep track of the page being displayed
let currentPage = "home";

// Beauty services for our studio
const services = [
    {
        name: "Lash Extensions",
        description: "Beautiful lashes for a glamorous look.",
        price: "$85"
    },
    {
        name: "Nail Services",
        description: "Stylish nails with a luxury finish.",
        price: "$55"
    },
    {
        name: "Brow Styling",
        description: "Perfectly shaped and defined eyebrows.",
        price: "$25"
    },
    {
        name: "Hair Styling",
        description: "Gorgeous hairstyles for any occasion.",
        price: "$75"
    }
];

// Navigation component
function createHeader() {
    return `
        <nav class="navbar">
            <div class="container d-flex flex-wrap
                        justify-content-center
                        justify-content-md-between gap-3">

                <span class="navbar-brand">
                    Pink Venom
                </span>

                <div class="d-flex flex-wrap
                            justify-content-center gap-2">
                    <button class="nav-link"
                            data-page="home">Home</button>
                    <button class="nav-link"
                            data-page="services">Services</button>
                    <button class="nav-link"
                            data-page="about">About</button>
                    <button class="nav-link"
                            data-page="portfolio">Portfolio</button>
     
                </div>

            </div>
        </nav>
    `;
}

// Reusable service card component
function createServiceCard(service) {
    return `
        <div class="col-md-6 col-lg-3">
            <div class="service-card">

                <h3>${service.name}</h3>

                <p>${service.description}</p>

                <p class="service-price">
                    Starting at ${service.price}
                </p>

                <button class="btn btn-gold"
                        data-service="${service.name}">
                    View Details
                </button>

            </div>
        </div>
    `;
}

// Home page component
function showHome() {
    return `
        <section class="hero">

            <h1>Pink Venom Beauty Studio</h1>

            <p class="slogan">
                A Little Venom, A Lot of Glam.
            </p>

            <p>
                Where beauty meets confidence,
                elegance, and a little attitude.
            </p>

            <button class="btn btn-pink"
                    data-page="services">
                Explore Services
            </button>

        </section>
    `;
}

// Services page component
function showServices() {
    return `
        <section>

            <div class="section-intro">
                <h2>Our Beauty Services</h2>
                <p>
                    Treat yourself to a little luxury.
                </p>
            </div>

            <div class="row g-4">
                ${services.map(createServiceCard).join("")}
            </div>

            <p id="service-message"
               aria-live="polite"></p>

        </section>
    `;
}

// About page component
function showAbout() {
    return `
        <section>

            <h2>About Pink Venom</h2>

            <div class="about-box">

                <h3>Beauty With Attitude</h3>

                <p>
                    Welcome to Pink Venom Beauty Studio,
                    where beauty, confidence, and luxury
                    come together.
                </p>

                <p>
                    Our goal is to help every client
                    feel beautiful, confident, and
                    ready to take on the world.
                </p>

                <p class="slogan">
                    A Little Venom, A Lot of Glam.
                </p>

                <button class="btn btn-pink"
                        data-page="services">
                    View Our Services
                </button>

            </div>

        </section>
    `;
}

/* Portfolio page component */
function showPortfolio() {
    return `
        <section>

            <h2>My Web Design Portfolio</h2>

            <div class="about-box">

                <h3>Featured Project</h3>

                <h3>Pink Venom Beauty Studio</h3>

                <p>
                    A luxury beauty studio website
                    created using HTML, CSS,
                    JavaScript, and Bootstrap.
                </p>

                <p>
                    This project features reusable
                    components, interactive navigation,
                    and a responsive design.
                </p>

                <h3>Skills Used</h3>

                <p>
                    HTML5 | CSS3 | JavaScript |
                    Bootstrap | UI/UX Design
                </p>

                <a class="btn btn-gold"
                   href="https://github.com/botswanajohnson/pink-venom-beauty-studio"
                   target="_blank"
                   rel="noopener noreferrer">
                    View My GitHub Project
                </a>

            </div>

        </section>
    `;
}

// Footer component
function createFooter() {
    return `
        <div class="footer">

            <p>Pink Venom Beauty Studio</p>

            <p class="footer-slogan">
                A Little Venom, A Lot of Glam.
            </p>

            <p>&copy; ${new Date().getFullYear()}
                Pink Venom Beauty Studio</p>

        </div>
    `;
}

// Display the selected page without reloading
function renderPage(page) {
    currentPage = page;

    if (currentPage === "home") {
        app.innerHTML = showHome();
    } else if (currentPage === "services") {
        app.innerHTML = showServices();
    } else if (currentPage === "about") {
        app.innerHTML = showAbout();
    } else if (currentPage === "portfolio") {
        app.innerHTML = showPortfolio();
    }


    // Highlight the active navigation button
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === currentPage
        );
    });
}

// Handle navigation and service button clicks
document.addEventListener("click", function(event) {

    // Check if a navigation button was clicked
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        renderPage(pageButton.dataset.page);
        return;
    }

    // Check if a service details button was clicked
    const serviceButton = event.target.closest("[data-service]");

    if (serviceButton) {
        const selectedService = services.find(service =>
            service.name === serviceButton.dataset.service
        );

        if (selectedService) {
            document.getElementById("service-message").textContent =
                selectedService.name + ": " +
                selectedService.description + " Starting at " +
                selectedService.price + ".";
        }
    }
});

// Load the navigation and footer once
header.innerHTML = createHeader();
footer.innerHTML = createFooter();

// Start the website on the Home page
renderPage("home");
