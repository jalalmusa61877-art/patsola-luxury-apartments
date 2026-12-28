
"use strict";

/* PATSOLA APARTMENTS */

const WHATSAPP_NUMBER = "2349013607766";

const apartmentData = {
  a: {
    name: "Apartment A",
    description: "Explore this apartment and contact PATSOLA APARTMENTS for current rates, availability and full details.",
    images: [
      "images/apartment-a-1.jpg.JPG",
      "images/apartment-a-3.jpg.JPG",
      "images/apartment-a-4.jpg.JPG",
      "images/apartment-a-5.jpg.JPG",
      "images/apartment-a-6.jpg.JPG"
    ]
  },

  b: {
    name: "Apartment B",
    description: "Explore this apartment and contact PATSOLA APARTMENTS for current rates, availability and full details.",
    images: Array.from({length: 6}, (_, i) =>
      `images/room-b-${i + 1}.jpg.JPG`
    )
  },

  c: {
    name: "Apartment C",
    description: "Explore this apartment and contact PATSOLA APARTMENTS for current rates, availability and full details.",
    images: Array.from({length: 16}, (_, i) =>
      `images/Short-c-${i + 1}.jpg.JPG`
    )
  }
};

const whatsappLink = message =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function openWhatsApp(message) {
  window.open(whatsappLink(message), "_blank");
}

/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* APARTMENT FILTERS */

const filterButtons = document.querySelectorAll(".filter-btn");
const apartmentCards = document.querySelectorAll(".apartment-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    apartmentCards.forEach(card => {
      const category = card.dataset.category;
      card.style.display =
        filter === "all" || category === filter ? "" : "none";
    });
  });
});

/* FAVOURITES */

document.querySelectorAll(".heart-btn").forEach(button => {
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    const liked = button.classList.toggle("liked");
    button.textContent = liked ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(liked));
  });
});

/* APARTMENT DETAILS MODAL */

const apartmentModal = document.getElementById("apartmentModal");
const modalClose = document.getElementById("modalClose");
const modalMainImage = document.getElementById("modalMainImage");
const modalThumbnails = document.getElementById("modalThumbnails");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalFacilities = document.getElementById("modalFacilities");

let currentApartment = null;

function closeApartmentModal() {
  if (apartmentModal) {
    apartmentModal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function openApartmentModal(apartmentKey) {
  const apartment = apartmentData[apartmentKey];

  if (!apartment || !apartmentModal) return;

  currentApartment = apartmentKey;

  if (modalTitle) modalTitle.textContent = apartment.name;

  if (modalDescription) {
    modalDescription.textContent = apartment.description;
  }

  if (modalFacilities) {
    modalFacilities.innerHTML = `
      <li>Contact us for apartment facilities.</li>
      <li>Ask about current availability.</li>
      <li>Contact us for booking rates.</li>
    `;
  }

  if (modalMainImage) {
    modalMainImage.src = apartment.images[0];
    modalMainImage.alt = apartment.name;
  }

  if (modalThumbnails) {
    modalThumbnails.innerHTML = "";

    apartment.images.forEach((image, index) => {
      const thumbnail = document.createElement("img");

      thumbnail.src = image;
      thumbnail.alt = `${apartment.name} photo ${index + 1}`;
      thumbnail.loading = "lazy";

      thumbnail.addEventListener("click", () => {
        if (modalMainImage) {
          modalMainImage.src = image;
        }
      });

      modalThumbnails.appendChild(thumbnail);
    });
  }

  apartmentModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

/* OPEN APARTMENT */

document.querySelectorAll(".view-apartment").forEach(button => {
  button.addEventListener("click", () => {
    openApartmentModal(button.dataset.apartment);
  });
});

/* CLOSE MODAL */

if (modalClose) {
  modalClose.addEventListener("click", closeApartmentModal);
}

if (apartmentModal) {
  apartmentModal.addEventListener("click", event => {
    if (event.target === apartmentModal) closeApartmentModal();
  });
}

/* GALLERY LIGHTBOX */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const image = item.dataset.gallery;

    if (lightbox && lightboxImage && image) {
      lightboxImage.src = image;
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });
});

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
}

/* DATE SETTINGS */

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const dateInputs = document.querySelectorAll(
  "#checkIn, #checkOut, #modalCheckIn, #modalCheckOut"
);

dateInputs.forEach(input => {
  input.min = getToday();
});

function updateCheckoutMin(checkIn, checkOut) {
  if (!checkIn || !checkOut) return;

  checkOut.min = checkIn.value || getToday();

  if (
    checkIn.value &&
    checkOut.value &&
    checkOut.value <= checkIn.value
  ) {
    checkOut.value = "";
  }
}

document.querySelectorAll("#checkIn, #modalCheckIn").forEach(input => {
  input.addEventListener("change", () => {
    const checkoutId = input.id === "checkIn"
      ? "checkOut"
      : "modalCheckOut";

    updateCheckoutMin(input, document.getElementById(checkoutId));
  });
});

/* MAIN BOOKING SEARCH */

const bookingSearch = document.getElementById("bookingSearch");

if (bookingSearch) {
  bookingSearch.addEventListener("submit", event => {
    event.preventDefault();

    const checkIn = document.getElementById("checkIn")?.value;
    const checkOut = document.getElementById("checkOut")?.value;
    const guests = document.getElementById("guests")?.value;

    if (!checkIn || !checkOut || !guests) {
      alert("Please complete all booking details.");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out must be after check-in.");
      return;
    }

    openWhatsApp(
      `Hello PATSOLA APARTMENTS, I would like to make a booking enquiry.\n\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\n\nPlease share available apartments and prices.`
    );
  });
}

/* MODAL BOOKING FORM */

const modalBookingForm = document.getElementById("modalBookingForm");

if (modalBookingForm) {
  modalBookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const checkIn = document.getElementById("modalCheckIn")?.value;
    const checkOut = document.getElementById("modalCheckOut")?.value;
    const guests = document.getElementById("modalGuests")?.value;

    if (!checkIn || !checkOut || !guests) {
      alert("Please complete all booking details.");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out must be after check-in.");
      return;
    }

    const apartmentName =
      apartmentData[currentApartment]?.name || "Apartment";

    openWhatsApp(
      `Hello PATSOLA APARTMENTS, I am interested in booking ${apartmentName}.\n\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\n\nPlease confirm availability and price.`
    );
  });
}

/* BACK TO TOP */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (backToTop) {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  });
}

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
  "section, .apartment-card, .gallery-item, .amenity-card"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

/* KEYBOARD CLOSE */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeApartmentModal();
    closeLightbox();
  }
});

console.log("PATSOLA APARTMENTS website is ready!");
