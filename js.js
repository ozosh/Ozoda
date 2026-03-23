// Til resurslari (tarjimalar)
const languages = {
  uz: {
      fillAllFields: "Iltimos, barcha maydonlarni to'ldiring.",
      booked: "Bilet bron qilindi.",
      canceledSaved: "Bekor qilish ma'lumoti saqlandi.",
      noHistory: "Hozircha hech qanday bilet tarixi mavjud emas.",
      canceled: "Bekor qilindi",
      bookedStatus: "Bron qilindi",
      reason: "Sabab",
      time: "Vaqt"
  },
  ru: {
      fillAllFields: "Пожалуйста, заполните все поля.",
      booked: "Билет забронирован.",
      canceledSaved: "Информация об отмене сохранена.",
      noHistory: "История билетов пока отсутствует.",
      canceled: "Отменен",
      bookedStatus: "Забронирован",
      reason: "Причина",
      time: "Время"
  },
  en: {
      fillAllFields: "Please fill in all fields.",
      booked: "Ticket booked.",
      canceledSaved: "Cancellation information saved.",
      noHistory: "No ticket history available.",
      canceled: "Cancelled",
      bookedStatus: "Booked",
      reason: "Reason",
      time: "Time"
  }
};

// Joriy tilni saqlash
let currentLang = 'uz';

// Tilni o‘zgartirish funksiyasi
function setLanguage(lang) {
  currentLang = lang;
  updateHistory(); // Tarixni yangilash
}

let ticketHistory = [];

// Bilet bron qilish funksiyasi
function bookTicket() {
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const date = document.getElementById("date").value;

  if (!from || !to || !date) {
      alert(languages[currentLang].fillAllFields);
      return;
  }

  const ticket = {
      from,
      to,
      date,
      status: languages[currentLang].bookedStatus,
      time: new Date().toLocaleString()
  };

  ticketHistory.push(ticket);
  alert(languages[currentLang].booked);
  updateHistory();
}

// Bekor qilishni boshlash
function cancelBooking() {
  document.getElementById("cancelReason").style.display = "block";
}

// Bekor qilish sababini yuborish
function submitCancelReason() {
  const reason = document.getElementById("reasonText").value.trim();
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const date = document.getElementById("date").value;

  if (!from || !to || !date || !reason) {
      alert(languages[currentLang].fillAllFields);
      return;
  }

  const ticket = {
      from,
      to,
      date,
      status: languages[currentLang].canceled,
      reason,
      time: new Date().toLocaleString()
  };

  ticketHistory.push(ticket);
  document.getElementById("cancelReason").style.display = "none";
  document.getElementById("reasonText").value = "";
  alert(languages[currentLang].canceledSaved);
  updateHistory();
}

// Tarixni ko‘rsatish
function openHistory() {
  document.getElementById("historySection").style.display = "block";
  window.scrollTo(0, document.getElementById("historySection").offsetTop);
  updateHistory();
}

// Tarixni yangilash
function updateHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  if (ticketHistory.length === 0) {
      list.innerHTML = `<li>${languages[currentLang].noHistory}</li>`;
      return;
  }

  ticketHistory.forEach(ticket => {
      let item = `<li><b>${ticket.from}</b> → <b>${ticket.to}</b> (${ticket.date}) - <i>${ticket.status}</i>`;

      if (ticket.status === languages[currentLang].canceled) {
          item += `, ${languages[currentLang].reason}: ${ticket.reason}`;
      }

      item += `, ${languages[currentLang].time}: ${ticket.time}</li>`;
      list.innerHTML += item;
  });
}

function toggleRegister() {
  const modal = document.getElementById("registerModal");
  modal.style.display = modal.style.display === "none" ? "flex" : "none";
}

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const phone = document.getElementById("regPhone").value.trim();

  if (!name || !email || !password || !phone) {
      alert("Iltimos, barcha maydonlarni to'ldiring.");
      return;
  }

  // Bu yerda siz backendga yuborishingiz mumkin (hozircha localStorage ishlatiladi)
  const user = { name, email, password, phone };
  localStorage.setItem("registeredUser", JSON.stringify(user));

  alert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
  document.getElementById("registerForm").reset();
  toggleRegister();
});
window.addEventListener("DOMContentLoaded", () => {
  const savedUser = localStorage.getItem("registeredUser");
  if (savedUser) {
      const user = JSON.parse(savedUser);
      document.getElementById("profileName").value = user.name;
      document.getElementById("profileEmail").value = user.email;
      document.getElementById("profilePhone").value = user.phone;
      // card bo‘sh qoladi yoki alohida kiritiladi
  }
});
