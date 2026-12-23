
const trips = [
  {
    id: 1,
    name: "Munnar Mountain Escape",
    category: "Hill Station",
    duration: "3 Days / 2 Nights",
    price: 5499,
    image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900",
    description: "Explore endless tea gardens, cool mountain air and beautiful viewpoints."
  },
  {
    id: 2,
    name: "Alleppey Houseboat Retreat",
    category: "Backwaters",
    duration: "2 Days / 1 Night",
    price: 6999,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
    description: "Enjoy a peaceful houseboat journey through Kerala's scenic backwaters."
  },
  {
    id: 3,
    name: "Varkala Beach Holiday",
    category: "Beach",
    duration: "3 Days / 2 Nights",
    price: 4999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    description: "Relax by the Arabian Sea, explore coastal cliffs and enjoy sunset views."
  },
  {
    id: 4,
    name: "Wayanad Nature Explorer",
    category: "Nature",
    duration: "4 Days / 3 Nights",
    price: 7999,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900",
    description: "Discover waterfalls, green forests and beautiful mountain landscapes."
  },
  {
    id: 5,
    name: "Kochi Heritage Tour",
    category: "Nature",
    duration: "2 Days / 1 Night",
    price: 3999,
    image: "https://images.unsplash.com/photo-1600100397608-f010e8d7b5b7?w=900",
    description: "Experience Kerala's history, local markets, art and coastal culture."
  },
  {
    id: 6,
    name: "Thekkady Wildlife Journey",
    category: "Nature",
    duration: "3 Days / 2 Nights",
    price: 5999,
    image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=900",
    description: "Experience green landscapes, spice gardens and a memorable nature escape."
  }
];

const packageGrid = document.getElementById("packageGrid");
const bookingList = document.getElementById("bookingList");
const modal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");

let activeFilter = "All";
let selectedTrip = null;

function loadBookings() {
  try {
    return JSON.parse(localStorage.getItem("keralaBookings")) || [];
  } catch {
    return [];
  }
}

let bookings = loadBookings();

function saveBookings() {
  localStorage.setItem("keralaBookings", JSON.stringify(bookings));
}

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function renderTrips(list = trips) {
  packageGrid.innerHTML = "";

  if (list.length === 0) {
    document.getElementById("emptyMessage").hidden = false;
    return;
  }

  document.getElementById("emptyMessage").hidden = true;

  list.forEach(trip => {
    const card = document.createElement("article");
    card.className = "package-card";

    const imageArea = document.createElement("div");
    imageArea.className = "package-image";

    const img = document.createElement("img");
    img.src = trip.image;
    img.alt = trip.name;
    img.loading = "lazy";

    const tag = document.createElement("span");
    tag.className = "package-tag";
    tag.textContent = trip.category.toUpperCase();

    imageArea.append(img, tag);

    const body = document.createElement("div");
    body.className = "package-body";

    const title = document.createElement("h3");
    title.textContent = trip.name;

    const description = document.createElement("p");
    description.className = "package-description";
    description.textContent = trip.description;

    const meta = document.createElement("div");
    meta.className = "package-meta";
    meta.innerHTML = `<span>◷ ${trip.duration}</span><span>✦ Kerala, India</span>`;

    const bottom = document.createElement("div");
    bottom.className = "package-bottom";

    const price = document.createElement("div");
    price.className = "package-price";
    price.textContent = formatPrice(trip.price);

    const priceNote = document.createElement("small");
    priceNote.textContent = "per person · demo price";
    price.appendChild(priceNote);

    const bookButton = document.createElement("button");
    bookButton.className = "book-btn";
    bookButton.textContent = "Book Now →";
    bookButton.addEventListener("click", () => openBooking(trip.id));

    bottom.append(price, bookButton);
    body.append(title, description, meta, bottom);
    card.append(imageArea, body);
    packageGrid.appendChild(card);
  });
}

function applyFilters() {
  const searchText = document.getElementById("searchDestination").value
    .trim()
    .toLowerCase();

  const filtered = trips.filter(trip => {
    const matchesCategory =
      activeFilter === "All" || trip.category === activeFilter;

    const matchesSearch =
      trip.name.toLowerCase().includes(searchText) ||
      trip.category.toLowerCase().includes(searchText) ||
      trip.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  renderTrips(filtered);
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    applyFilters();
  });
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const date = document.getElementById("searchDate").value;

  if (date && date < getToday()) {
    alert("Please select today or a future travel date.");
    return;
  }

  applyFilters();
  document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("searchDestination").addEventListener("input", applyFilters);

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

document.getElementById("searchDate").min = getToday();
document.getElementById("bookingDate").min = getToday();

function openBooking(tripId) {
  selectedTrip = trips.find(trip => trip.id === tripId);

  if (!selectedTrip) return;

  document.getElementById("tripId").value = selectedTrip.id;
  document.getElementById("selectedTrip").textContent =
    `${selectedTrip.name} · ${formatPrice(selectedTrip.price)} per person`;

  const searchDate = document.getElementById("searchDate").value;
  const bookingDate = document.getElementById("bookingDate");

  bookingDate.value = searchDate || "";
  bookingDate.min = getToday();

  document.getElementById("bookingGuests").value =
    document.getElementById("searchGuests").value;

  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeBooking() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("closeModal").addEventListener("click", closeBooking);

modal.addEventListener("click", event => {
  if (event.target === modal) closeBooking();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBooking();
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const trip = trips.find(
    item => item.id === Number(document.getElementById("tripId").value)
  );

  if (!trip) {
    alert("Please select a valid travel package.");
    return;
  }

  const name = document.getElementById("travellerName").value.trim();
  const email = document.getElementById("travellerEmail").value.trim();
  const phone = document.getElementById("travellerPhone").value.trim();
  const date = document.getElementById("bookingDate").value;
  const guests = Number(document.getElementById("bookingGuests").value);

  if (!name || !email || !/^[0-9]{10}$/.test(phone)) {
    alert("Please enter valid traveller details.");
    return;
  }

  if (!date || date < getToday()) {
    alert("Please select a valid future travel date.");
    return;
  }

  const booking = {
    bookingId: "KER" + Date.now().toString().slice(-8),
    tripId: trip.id,
    tripName: trip.name,
    traveller: name,
    email,
    phone,
    date,
    guests,
    total: trip.price * guests,
    status: "Confirmed"
  };

  bookings.unshift(booking);
  saveBookings();
  renderBookings();
  bookingForm.reset();
  closeBooking();

  alert(`Booking successful!\nYour booking ID is ${booking.bookingId}`);

  document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
});

function renderBookings() {
  bookingList.innerHTML = "";

  if (bookings.length === 0) {
    const message = document.createElement("div");
    message.className = "no-bookings";
    message.textContent = "No bookings yet. Explore Kerala and book your first trip!";
    bookingList.appendChild(message);
    return;
  }

  bookings.forEach(booking => {
    const card = document.createElement("article");
    card.className = "booking-card";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = booking.tripName;

    const info = document.createElement("p");
    info.textContent =
      `Booking ID: ${booking.bookingId} | Traveller: ${booking.traveller} | ` +
      `Date: ${booking.date} | Guests: ${booking.guests} | ` +
      `Total: ${formatPrice(booking.total)}`;

    const status = document.createElement("span");
    status.className = "booking-status";
    status.textContent = booking.status;

    details.append(title, info, status);
    card.appendChild(details);

    if (booking.status !== "Cancelled") {
      const cancelButton = document.createElement("button");
      cancelButton.className = "cancel-btn";
      cancelButton.textContent = "Cancel Booking";
      cancelButton.addEventListener("click", () => cancelBooking(booking.bookingId));
      card.appendChild(cancelButton);
    }

    bookingList.appendChild(card);
  });
}

function cancelBooking(bookingId) {
  const confirmed = confirm("Are you sure you want to cancel this booking?");

  if (!confirmed) return;

  bookings = bookings.map(booking =>
    booking.bookingId === bookingId
      ? { ...booking, status: "Cancelled" }
      : booking
  );

  saveBookings();
  renderBookings();
}

renderTrips();
renderBookings();
