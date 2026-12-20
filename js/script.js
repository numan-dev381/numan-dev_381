// Main JavaScript file
console.log("Numan Nasir Portfolio Loaded Successfully!");

// 1. Highlight the menu link of the section you are looking at
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navLinks.forEach((link) => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));

// 2. Close the mobile menu after a link is clicked
const menu = document.getElementById("navbarNav");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// 3. Hero photo moves slowly while scrolling, but stays inside the hero
const heroImage = document.querySelector(".hero-image");
let waiting = false;

function moveHeroImage() {
    // moves down 12% of the scroll distance, maximum 70px
    const offset = Math.min(window.scrollY * 0.12, 70);
    heroImage.style.setProperty("--parallax", offset);
    waiting = false;
}

window.addEventListener("scroll", () => {
    if (!waiting) {
        waiting = true;
        requestAnimationFrame(moveHeroImage);
    }
});

// 4. Contact form: check the fields, then open the visitor's email app
const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        formNote.textContent = "";
        return;
    }

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const subject = form.elements["subject"].value.trim();
    const message = form.elements["message"].value.trim();

    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;

    window.location.href =
        "mailto:numannasir3815@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    formNote.textContent =
        "Your email app should open with your message ready. Press Send there to deliver it.";

    form.reset();
    form.classList.remove("was-validated");
});

// 5. Certificates: show the certificate image in a pop-up
const certModal = document.getElementById("certModal");
const certImage = document.getElementById("certModalImage");
const certMissing = document.getElementById("certModalMissing");
const certTitle = document.getElementById("certModalTitle");

certModal.addEventListener("show.bs.modal", (event) => {
    const card = event.relatedTarget;

    certTitle.textContent = card.dataset.certTitle;
    certImage.alt = card.dataset.certTitle + " certificate";
    certImage.hidden = true;
    certMissing.hidden = true;
    certImage.src = card.dataset.certSrc;

    // if the image was already loaded before, show it straight away
    if (certImage.complete && certImage.naturalWidth > 0) {
        certImage.hidden = false;
    }
});

certImage.addEventListener("load", () => {
    certImage.hidden = false;
    certMissing.hidden = true;
});

certImage.addEventListener("error", () => {
    certImage.hidden = true;
    certMissing.hidden = false;
});

// 6. CV button: until the CV file exists, show a friendly message
const cvButton = document.getElementById("cvButton");
const cvNote = document.getElementById("cvNote");

if (cvButton && cvNote) {
    cvButton.addEventListener("click", (event) => {
        event.preventDefault();
        cvNote.textContent = "My CV is not ready yet. Please check back soon.";
    });
}