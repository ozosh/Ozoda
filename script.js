// Sayt yuklanayotganda turistik joylarni ko'rsatish
window.onload = showAttractions;

// Turistik joylarni ko'rsatish funksiyasi
const attractions = [ 
     {
        name: "Registon, Samarkand",
        location: "Samarkand",
        image: "imeges/registon.jpg",
        description: "Samarkand shahridagi tarixiy va me'moriy majmua."
    },
    {
        name: "Bukhara Fortress, Bukhara",
        location: "Bukhara",
        image: "imeges/bukhara_fortress.jpg",
        description: "Buxorodagi qadimiy qal'a va tarixiy obida."
    },
    {
        name: "Chorsu Bazaar, Tashkent",
        location: "Tashkent",
        image: "imeges/chor_su_bazaar.jpg",
        description: "Toshkent shahridagi mashhur bazar va savdo markazi."
    },
    {
        name: "Khiva, Ichan Kala",
        location: "Khiva",
        image: "imeges/khiva.jpg",
        description: "Xiva shahridagi qadimiy Ichan Kala ko'chasi."
    },
    {
        name: "Shah-i-Zinda, Samarkand",
        location: "Samarkand",
        image: "imeges/shah_i_zinda.jpg",
        description: "Samarkand shahridagi maqbaralar majmui."
    },
    {
        name: "Ark Fortress, Bukhara",
        location: "Bukhara",
        image: "imeges/ark_fortress.jpg",
        description: "Buxorodagi qadimiy Ark qal'asi."
    },
    {
        name: "Gur-e-Amir Mausoleum, Samarkand",
        location: "Samarkand",
        image: "imeges/gur_e_amir.jpg",
        description: "Amir Temurning maqbarasi."
    },
    {
        name: "Tashkent TV Tower, Tashkent",
        location: "Tashkent",
        image: "imeges/tashkent_tv_tower.jpg",
        description: "Toshkent shahridagi eng baland inshoot."
    },
    {
        name: "Kalta Minor, Khiva",
        location: "Khiva",
        image: "imeges/kalta_minor.jpg",
        description: "Xivadagi mashhur Kalta Minor minora."
    },
    {
        name: "Fergana Valley, Fergana",
        location: "Fergana",
        image: "imeges/fergana_valley.jpg",
        description: "Farg'ona vodiysi va uning go'zal manzaralari."
    },
    {
        name: "Bibi-Khanym Mosque, Samarkand",
        location: "Samarkand",
        image: "imeges/bibi_khanym.jpg",
        description: "Samarkanddagi mashhur Bibi-Khanym masjidi."
    },
    {
        name: "Mausoleum of Khoja Daniyar, Sogdiana",
        location: "Sogdiana",
        image: "imeges/khaja_daniyar.jpg",
        description: "Khoja Daniyar maqbarasi, diniy tarixiy joy."
    },
    {
        name: "The Ark Palace, Tashkent",
        location: "Tashkent",
        image: "imeges/ark_palace.jpg",
        description: "Toshkentdagi knyaz Romanov saroyi rekonstruksiya qilinib, muzeyga aylantiriladi"
    },
    {
        name: "Aisha Bibi Mausoleum, Taraz",
        location: "Taraz",
        image: "imeges/aisha_bibi.jpg",
        description: "Taraz shahridagi Aisha Bibi maqbarasi."
    },
    {
        name: "Chimgan Mountains, Tashkent Region",
        location: "Tashkent Region",
        image: "imeges/chimgan_mountains.jpg",
        description: "Toshkent viloyatidagi Chimgan tog'lari."
    },
    {
        name: "Aral Sea, Karakalpakstan",
        location: "Karakalpakstan",
        image: "imeges/aral_sea.jpg",
        description: "Aral dengizi, tabiatning o'zgarishlari."
    },
    {
        name: "Karakalpakstan Museum, Nukus",
        location: "Nukus",
        image: "imeges/muzey.jpg",
        description: "Qoraqalpog'istonning milliy muzeyi."
    },
    {
        name: "Khazrati Imam Complex, Tashkent",
        location: "Tashkent",
        image: "imeges/khazrati_imam.jpg",
        description: "Toshkent shahridagi Khazrati Imam majmuasi."
    },
    {
        name: "Syrdarya River, Syrdarya",
        location: "Syrdarya",
        image: "imeges/syrdarya_river.jpg",
        description: "Sirdaryo daryosi bo'yidagi manzaralar."
    },
    {
        name: "Andijan, Andijan",
        location: "Andijan",
        image: "imeges/Bobur _bogi.jpg",
        description: "Andijon shahridagi Bobur bog`i."
    },
    {
        name: "Bukhara Caravanserai, Bukhara",
        location: "Bukhara",
        image: "imeges/bukhara_caravanserai.jpg",
        description: "Buxorodagi qadimiy karvonsaroy."
    },
    {
        name: "Tashkent Botanical Garden, Tashkent",
        location: "Tashkent",
        image: "imeges/tashkent_botanical_garden.jpg",
        description: "Toshkent shahridagi botanik bog'."
    },
    {
        name: "Nurata Mountains, Navoi",
        location: "Navoi",
        image: "imeges/nurata_mountains.jpg",
        description: "Navoi viloyatidagi Nurata tog'lari."
    },
    {
        name: "Kokand, Fergana",
        location: "Fergana",
        image: "imeges/kokand.jpg",
        description: "Qo`qon shahri, Jomiy masjidi."
    },
    {
        name: "Oqsaroy,Kashkadarya",
        location: "Kashkadarya",
        image: "imeges/Oqsaroy.jpg",
        description: "Oqsaroy (Shahrisabz),Amir Temur qurdirgan saroy qoldiqlari."
    },
    {
        name: "Kitob geologik qo`riqxonasi,  Kashkadarya",
        location: "Kashkadarya",
        image: "imeges/Kitob.jpg",
        description: "Kitob geologik qo`riqxonasi,Geologik tadqiqot va tabiatni kuzatish maskani."
    },
    {
        name: "Fayoztepa, Surkhandarya",
        location: "Surkhandarya",
        image: "imeges/Fayoztepa.jpg",
        description: "Fayoztepa , Buddist monastiri qoldiqlar"
    },
    {
        name: "Aydarko`l,  Navoi",
        location: " Navoi",
        image: "imeges/Aydarkol.jpg",
        description: "Aydarko`l_Tabiat qo`ynidagi go`zal ko`l"
    },
    {
        name: "Zomin milliy bog`i, Jizzakh",
        location: "Jizzakh",
        image: "imeges/Zomin_milliy_bogi.jpg",
        description: "Zomin milliy bog`i,Tog`-o`rmon hududi va sayyohlik maskani."
    },
    {
        name: "Sardoba suv ombori,Syrdarya",
        location: "Syrdarya",
        image: "imeges/Sardoba_suv_ombori.jpg",
        description: "Sardoba suv ombori Dam olish va baliq ovlash maskani."
    },
    {
        name: "Toshkent metropoliteni, Tashkent",
        location: "Tashkent",
        image: "imeges/Toshkent_metropoliteni.jpg",
        description: "Chiroyli va noyob metro bekatlari"
    },
    {
        name: "Tuzkon ko`li, Jizzakh",
        location: "Jizzakh",
        image: "imeges/Tuzkon.jpg",
        description: "Tuzkon ko'li - Aydar-Arnasoy ko'llar tizimiga kiruvchi uchta katta yopiq drenajli sho'r ko'llardan biri"
    },
    {
        name: "lyabi-hovuz ansambili,Bukhara",
        location: "Bukhara",
        image: "imeges/lyabi-hovuz_ansambili.jpg",
        description: "Tosh hovuz, masjid va madrasadan tashkil topgan maydon"
    },
    {
        name: "Beldersoy, Tashkent Region",
        location: "Tashkent",
        image: "imeges/Beldersoy.jpg",
        description: "Beldersoy: Tog` chang`i kurortlari va tabiatning go`zalligini sevuvchilar uchun ideal joy."
    },
    {
        name: "Kampirtepa, Surkhandarya Region",
        location: "Surkhandarya ",
        image: "imeges/Kampirtepa.jpg",
        description: "Kampirtepa: Qadimgi shahar xarobalari va arxeologik izlanishlar markazi."
    },
    {
        name: "Afrosiyob, Samarkand Region",
        location: "Samarkand",
        image: "imeges/Afrosiyob.jpg",
        description: "Afrosiyob muzeyi: Qadimgi Samarqand tarixi haqida ma`lumot beruvchi muzey."
    },
    {
        name: "Ayazqala,Karakalpakstan",
        location: "Karakalpakstan",
        image: "imeges/Ayazqala.jpg",
        description: "Ayazqala: Antik qal`a xarobalari, tarixiy qadriyatlar manbai."
    },
    {
        name: "Kyzylkum Desert Reserve, Navoi Region",
        location: "Navoi ",
        image: "imeges/Kyzylkum.jpg",
        description: "Kyzylkum Desert Reserve: Noyob hayvonot va o`simlik dunyosini kuzatish imkoniyati."
    },
    {
        name: "Raboti Malik karvon saroyi, Navoi Region",
        location: "Navoi",
        image: "imeges/Raboti.jpg",
        description: "Raboti Malik karvon saroyi: Qadimiy karvon yo`llarida joylashgan tarixiy obida."
    },
    {
        name: "Kosonsoy, Namangan Region",
        location: "Namangan",
        image: "imeges/Kosonsoy.jpg",
        description: "Kosonsoy: Tog`li hudud, dam olish maskanlari va sanatoriylari bilan mashhur."
    }
];

// Turistik joylarni sahifaga chiqarish
function showAttractions() {
    const container = document.getElementById('attractionsContainer');
    if (!container) return;

    container.innerHTML = ''; // Avvalgi ma'lumotlarni tozalash

    attractions.forEach(attraction => {
        const card = document.createElement('div');
        card.className = 'attraction-card';

        card.innerHTML = `
            <img src="${attraction.image}" alt="${attraction.name}" class="attraction-image"/>
            <h3>${attraction.name}</h3>
            <p><strong>Joylashuvi:</strong> ${attraction.location}</p>
            <p>${attraction.description}</p>
        `;

        container.appendChild(card);
    });
}

// Profil panelini ochish/yopish
function toggleProfile() {
    const profileSidebar = document.getElementById('profileSidebar');
    profileSidebar.classList.toggle('open');
}

// Profilni tahrirlash uchun maydonlarni faollashtirish
function editProfile() {
    const fields = ['profileName', 'profileEmail', 'profilePhone', 'profileCard'];
    fields.forEach(field => {
        const el = document.getElementById(field);
        if(el) el.disabled = false;
    });
    const saveBtn = document.getElementById('saveProfileBtn');
    if(saveBtn) saveBtn.disabled = false;
}

// Profilni saqlash va maydonlarni o‘qish uchun o‘zgartirish
function saveProfile() {
    alert("Profil saqlandi!");
    const fields = ['profileName', 'profileEmail', 'profilePhone', 'profileCard'];
    fields.forEach(field => {
        const el = document.getElementById(field);
        if(el) el.disabled = true;
    });
    const saveBtn = document.getElementById('saveProfileBtn');
    if(saveBtn) saveBtn.disabled = true;
}

// Biletlarni saqlash uchun global massiv (oddiy misol uchun)
let bookedTickets = [];

// Biletni bron qilish funksiyasi
function bookTicket() {
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const date = document.getElementById('date').value;

    if (!from || !to || !date) {
        alert("Iltimos, biletni bron qilish uchun barcha maydonlarni to‘ldiring.");
        return;
    }

    // Tekshirish: agar xuddi shu bilet allaqachon bron qilingan bo'lsa
    const alreadyBooked = bookedTickets.some(ticket =>
        ticket.from.toLowerCase() === from.toLowerCase() &&
        ticket.to.toLowerCase() === to.toLowerCase() &&
        ticket.date === date
    );

    if (alreadyBooked) {
        alert(`Siz allaqachon ${from} dan ${to} gacha, ${date} sanasiga biletni bron qilgansiz.`);
        return;
    }

    // Bron qilingan biletni massivga qo'shish
    bookedTickets.push({ from, to, date });

    alert(`Bilet muvaffaqiyatli bron qilindi!\n\nYo'nalish: ${from} → ${to}\nSana: ${date}`);

    // Kerak bo'lsa, bron holatini sahifada ko'rsatish uchun kod yozish mumkin
}


// Biletni bekor qilish va sabab kiritish oynasini ko'rsatish
function cancelBooking() {
    const cancelReasonDiv = document.getElementById('cancelReason');
    if(cancelReasonDiv) cancelReasonDiv.style.display = 'block';
}

// Bekor qilish sababini yuborish
function submitCancelReason() {
    const reasonInput = document.getElementById('reasonText');
    if(reasonInput && reasonInput.value.trim()) {
        alert("Bekor qilish sababi yuborildi: " + reasonInput.value);
        reasonInput.value = ''; // maydonni tozalash
        const cancelReasonDiv = document.getElementById('cancelReason');
        if(cancelReasonDiv) cancelReasonDiv.style.display = 'none';
    } else {
        alert("Iltimos, sababni kiriting.");
    }
}

// Bilet qidirish funksiyasi
function searchTickets() {
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const date = document.getElementById('date').value;
    const resultDiv = document.getElementById('result');

    resultDiv.innerHTML = ""; // Natijani tozalash

    if (!from || !to || !date) {
        alert("Iltimos, barcha maydonlarni to'ldiring.");
        return;
    }

    // Bu yerga haqiqiy qidirish algoritmini qo'yishingiz mumkin
    // Hozircha misol uchun alert o‘rniga natijani sahifaga chiqaramiz
    resultDiv.innerHTML = `<p>Bilet qidirildi: <strong>${from}</strong> dan <strong>${to}</strong> gacha, <strong>${date}</strong> sanasiga.</p>`;
}

// Taklif yoki shikoyat yuborish funksiyasi
function sendFeedback() {
    const feedbackText = document.getElementById('feedbackText').value.trim();

    if (!feedbackText) {
        alert("Iltimos, taklif yoki shikoyatingizni kiriting.");
        return;
    }

    // Bu yerda serverga yuborish uchun AJAX yoki fetch funksiyasini qo'shishingiz mumkin
    // Hozircha alert va matnni tozalash

    alert("Taklif yoki shikoyatingiz uchun rahmat!");

    // Matn maydonini tozalash
    document.getElementById('feedbackText').value = "";
}

  

// Taklif va shikoyatlarni panelini ochish/yopish
function toggleFeedback() {
    const feedbackSidebar = document.getElementById('feedbackSidebar');
    feedbackSidebar.classList.toggle('open');
}

// Ovozli qidiruvni boshlash (funksionallik qo'shilishi kerak)
function startVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Brauzeringiz ovozli qidiruvni qo‘llab-quvvatlamaydi.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "uz-UZ";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();
    document.getElementById("searchResult").innerText = "Iltimos, gapiring...";

    recognition.onresult = function(event) {
      const transcript = event.results[0][0].transcript;
      document.getElementById("searchResult").innerText = "Natija: " + transcript;
      console.log("Qidirilayotgan so‘z:", transcript);
    };

    recognition.onerror = function(event) {
      document.getElementById("searchResult").innerText = "Xatolik: " + event.error;
    };

    recognition.onend = function() {
      console.log("Ovozli qidiruv yakunlandi.");
    };
  }

// Tarjimani o'z ichiga olgan obyekt
const translations = {
    uz: {
      logo: "Uzrailbron",
      profileBtn: "Shaxsiy profil",
      feedbackBtn: "Taklif va shikoyatlar",
      profileTitle: "Shaxsiy Ma'lumotlar",
      name: "Ism:",
      email: "Email:",
      phone: "Telefon:",
      card: "Karta raqami:",
      save: "Saqlash",
      edit: "Tahrirlash",
      feedbackTitle: "Taklif va Shikoyatlaringiz",
      feedbackPlaceholder: "Taklif yoki shikoyatingizni kiriting...",
      send: "Yuborish",
      searchTitle: "Biletlarni qidirish",
      from: "Qayerdan:",
      to: "Qayerga:",
      date: "Sanasi:",
      searchBtn: "Qidirish",
      voiceSearch: "Ovozli Qidirish",
      attractionsTitle: "O'zbekistondagi diqqatga sazovor joylar",
      bookingTitle: "Biletni bron qilish",
      bookBtn: "Bron qilish",
      cancelBtn: "Bekor qilish",
      reason: "Sabab:",
      reasonPlaceholder: "Biletni bekor qilish sababini kiriting...",
      footer: "© 2025 Uzrailbron. Barcha huquqlar himoyalangan."
    },
    ru: {
      logo: "Узрайлброн",
      profileBtn: "Личный профиль",
      feedbackBtn: "Предложения и жалобы",
      profileTitle: "Личная информация",
      name: "Имя:",
      email: "Эл. почта:",
      phone: "Телефон:",
      card: "Номер карты:",
      save: "Сохранить",
      edit: "Редактировать",
      feedbackTitle: "Ваши предложения и жалобы",
      feedbackPlaceholder: "Введите ваше предложение или жалобу...",
      send: "Отправить",
      searchTitle: "Поиск билетов",
      from: "Откуда:",
      to: "Куда:",
      date: "Дата:",
      searchBtn: "Поиск",
      voiceSearch: "Голосовой поиск",
      attractionsTitle: "Достопримечательности Узбекистана",
      bookingTitle: "Бронирование билета",
      bookBtn: "Забронировать",
      cancelBtn: "Отменить",
      reason: "Причина:",
      reasonPlaceholder: "Введите причину отмены билета...",
      footer: "© 2025 Узрайлброн. Все права защищены."
    },
    en: {
      logo: "Uzrailbron",
      profileBtn: "Personal Profile",
      feedbackBtn: "Feedback & Complaints",
      profileTitle: "Personal Information",
      name: "Name:",
      email: "Email:",
      phone: "Phone:",
      card: "Card Number:",
      save: "Save",
      edit: "Edit",
      feedbackTitle: "Your Feedback and Complaints",
      feedbackPlaceholder: "Enter your feedback or complaint...",
      send: "Send",
      searchTitle: "Search for Tickets",
      from: "From:",
      to: "To:",
      date: "Date:",
      searchBtn: "Search",
      voiceSearch: "Voice Search",
      attractionsTitle: "Tourist Attractions in Uzbekistan",
      bookingTitle: "Book a Ticket",
      bookBtn: "Book",
      cancelBtn: "Cancel",
      reason: "Reason:",
      reasonPlaceholder: "Enter the reason for cancellation...",
      footer: "© 2025 Uzrailbron. All rights reserved."
    }
  };
  
  // Tilni o'zgartiruvchi funksiya
  function changeLanguage() {
    const selectedLang = document.getElementById("language").value;
    alert(`Til o'zgartirildi: ${selectedLang}`);
  
    const elements = document.querySelectorAll("[data-i18n]");
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
  
    // Oddiy matnlar uchun
    elements.forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[selectedLang] && translations[selectedLang][key]) {
        el.textContent = translations[selectedLang][key];
      }
    });
  
    // Input / textarea uchun placeholderlar
    placeholders.forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (translations[selectedLang] && translations[selectedLang][key]) {
        el.placeholder = translations[selectedLang][key];
      }
    });
  }
  