const hotels = [
  {
    id: 1,
    name: "Grand Luxury Hotel",
    location: "Surabaya",
    price: 650000,
    rating: 4.9,
    description: "Hotel elegan dengan fasilitas premium dan kolam renang.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "The Royal Garden",
    location: "Bali",
    price: 850000,
    rating: 4.8,
    description: "Penginapan nyaman dengan pemandangan taman tropis.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Urban Stay Hotel",
    location: "Jakarta",
    price: 550000,
    rating: 4.7,
    description: "Hotel modern yang strategis di pusat kota.",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Malioboro Heritage",
    location: "Yogyakarta",
    price: 450000,
    rating: 4.8,
    description: "Hotel bernuansa klasik dekat kawasan wisata.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Ocean View Resort",
    location: "Bali",
    price: 1200000,
    rating: 5.0,
    description: "Resort mewah dengan pemandangan laut yang indah.",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Surabaya City Inn",
    location: "Surabaya",
    price: 380000,
    rating: 4.6,
    description: "Hotel praktis dan nyaman untuk perjalanan bisnis.",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  },
];

const hotelList = document.getElementById("hotelList");
const locationInput = document.getElementById("location");
const sortPrice = document.getElementById("sortPrice");
const modal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");

let selectedHotel = null;

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(number);
}

function renderHotels(data) {
  hotelList.innerHTML = "";

  document.getElementById("resultInfo").textContent =
    `${data.length} hotel ditemukan`;

  if (data.length === 0) {
    hotelList.innerHTML = `
      <div class="empty-result">
        <h3>Hotel tidak ditemukan</h3>
        <p>Coba pilih lokasi atau pencarian yang berbeda.</p>
      </div>
    `;
    return;
  }

  data.forEach((hotel) => {
    const card = document.createElement("article");
    card.className = "hotel-card";

    card.innerHTML = `
      <img src="${hotel.image}" alt="${hotel.name}"
        onerror="this.src='https://placehold.co/800x500?text=Hotel'">

      <div class="hotel-info">
        <p class="hotel-location">📍 ${hotel.location}</p>
        <h3>${hotel.name}</h3>
        <p class="rating">★ ${hotel.rating} / 5.0</p>
        <p class="hotel-description">${hotel.description}</p>

        <div class="hotel-bottom">
          <div class="hotel-price">
            <strong>${formatRupiah(hotel.price)}</strong>
            <small>per malam / kamar</small>
          </div>

          <button class="book-button" data-id="${hotel.id}">
            Pesan Sekarang
          </button>
        </div>
      </div>
    `;

    hotelList.appendChild(card);
  });
}

function searchHotels() {
  const location = locationInput.value;

  let filteredHotels = hotels.filter((hotel) => {
    return !location || hotel.location === location;
  });

  if (sortPrice.value === "low") {
    filteredHotels.sort((a, b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    filteredHotels.sort((a, b) => b.price - a.price);
  }

  renderHotels(filteredHotels);
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;

  if (checkin && checkout && checkout <= checkin) {
    showToast("Tanggal check-out harus setelah check-in.");
    return;
  }

  searchHotels();

  document.getElementById("hotel").scrollIntoView({
    behavior: "smooth",
  });
});

sortPrice.addEventListener("change", searchHotels);

function openBooking(hotelId) {
  selectedHotel = hotels.find((hotel) => hotel.id === hotelId);

  if (!selectedHotel) return;

  document.getElementById("hotelId").value = selectedHotel.id;
  document.getElementById("selectedHotel").textContent =
    `${selectedHotel.name} - ${selectedHotel.location}`;

  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;

  document.getElementById("bookingCheckin").value = checkin;
  document.getElementById("bookingCheckout").value = checkout;
  document.getElementById("bookingGuests").value = guests;

  modal.classList.add("show");
  updateTotalPrice();
}

hotelList.addEventListener("click", (event) => {
  const button = event.target.closest(".book-button");

  if (button) {
    openBooking(Number(button.dataset.id));
  }
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

function getNightCount() {
  const checkin = document.getElementById("bookingCheckin").value;
  const checkout = document.getElementById("bookingCheckout").value;

  if (!checkin || !checkout) return 0;

  const start = new Date(checkin + "T00:00:00");
  const end = new Date(checkout + "T00:00:00");

  return Math.round((end - start) / 86400000);
}

function updateTotalPrice() {
  if (!selectedHotel) return;

  const nights = getNightCount();
  const total = nights > 0 ? selectedHotel.price * nights : 0;

  document.getElementById("totalPrice").textContent = formatRupiah(total);

  document.getElementById("nightInfo").textContent =
    nights > 0
      ? `${nights} malam × ${formatRupiah(selectedHotel.price)}`
      : "Pilih tanggal check-in dan check-out yang benar.";
}

document
  .getElementById("bookingCheckin")
  .addEventListener("change", updateTotalPrice);

document
  .getElementById("bookingCheckout")
  .addEventListener("change", updateTotalPrice);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedHotel) return;

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const checkin = document.getElementById("bookingCheckin").value;
  const checkout = document.getElementById("bookingCheckout").value;
  const guests = Number(document.getElementById("bookingGuests").value);
  const nights = getNightCount();

  if (!name || !email || !checkin || !checkout) {
    showToast("Mohon lengkapi seluruh data pemesanan.");
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (new Date(checkin + "T00:00:00") < today) {
    showToast("Tanggal check-in tidak boleh di masa lalu.");
    return;
  }

  if (nights <= 0) {
    showToast("Tanggal check-out harus setelah check-in.");
    return;
  }

  const booking = {
    bookingId: "SE" + Date.now(),
    customerName: name,
    email: email,
    hotel: selectedHotel.name,
    location: selectedHotel.location,
    checkin: checkin,
    checkout: checkout,
    guests: guests,
    nights: nights,
    total: selectedHotel.price * nights,
    status: "Menunggu konfirmasi",
  };

  // Simpan data pemesanan di browser
  const bookings = JSON.parse(localStorage.getItem("stayEaseBookings") || "[]");

  bookings.push(booking);

  localStorage.setItem("stayEaseBookings", JSON.stringify(bookings));

  modal.classList.remove("show");
  bookingForm.reset();

  showToast(`Pemesanan berhasil disimpan! ID: ${booking.bookingId}`);

  console.log("Data pemesanan:", booking);
});

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// Tanggal check-in minimal hari ini
const todayString = new Date().toLocaleDateString("en-CA");

document.getElementById("checkin").min = todayString;
document.getElementById("bookingCheckin").min = todayString;
document.getElementById("checkout").min = todayString;
document.getElementById("bookingCheckout").min = todayString;

// Tampilkan hotel saat halaman pertama dibuka
renderHotels(hotels);
