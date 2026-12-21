let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let services = [];

const servicesContainer = document.getElementById("servicesContainer");
const translations = {
    tr: {
        offlineTitle: "📥 Çevrimdışı Rehber",
offlineDesc: "Hizmet bilgilerini kaydet ve internet olmadan eriş.",
downloadGuide: "📥 Rehberi Kaydet",
onlineStatus: "🟢 İnternet bağlantısı var",
offlineStatus: "🔴 İnternet bağlantısı yok",
downloadSuccess: "✓ Rehber başarıyla kaydedildi.",
downloadError: "Rehber kaydedilemedi.",
noOfflineData: "Henüz kaydedilmiş rehber bulunmuyor.",
savedGuide: "✓ Kaydedilmiş rehber hazır.",
        verifiedLabel: "✓ Doğrulandı",
pendingLabel: "⏳ Onay bekliyor",
        favoritesTitle: "❤️ Favori Hizmetlerim",
favoritesDesc: "Kaydettiğin hizmetlere buradan ulaşabilirsin.",
emptyFavorites: "Henüz favori hizmetin bulunmuyor.",
        servicesTitle: "Yerel Hizmetleri Keşfet",
servicesDesc: "Şehrini ve ihtiyacın olan hizmet kategorisini seç.",
allCities: "Tüm Şehirler",
filterIstanbul: "İstanbul",
filterAthens: "Atina",
allCategories: "Tüm Kategoriler",
filterHealth: "Sağlık",
filterTransport: "Ulaşım",
filterEducation: "Eğitim",
filterOfficial: "Resmî İşlemler",
        welcome: "Yeni şehrine hoş geldin! 🌍",
        description: "İhtiyacın olan yerel hizmetleri kendi dilinde kolayca keşfet.",
        explore: "Hizmetleri Keşfet",
        home: "Ana Sayfa",
        services: "Hizmetler",
        favorites: "Favorilerim",
        offline: "Çevrimdışı Rehber",

        chooseCity: "Şehrini Seç",
        istanbul: "🇹🇷 İstanbul",
        turkey: "Türkiye",
        athens: "🇬🇷 Atina",
        greece: "Yunanistan",

        categories: "Hizmet Kategorileri",
        health: "🏥 Sağlık",
        healthDesc: "Hastaneler ve eczaneler",
        transport: "🚌 Ulaşım",
        transportDesc: "Metro, otobüs ve toplu taşıma",
        education: "🎓 Eğitim",
        educationDesc: "Okullar ve dil kursları",
        official: "🏛️ Resmî İşlemler",
        officialDesc: "Belediye ve göçmenlik işlemleri",

        slogan: "Herkes için erişilebilir bir şehir.",
        copyright: "© 2026 WelcomeEU | Tüm hakları saklıdır."
    },

    en: {
        offlineTitle: "📥 Offline Guide",
offlineDesc: "Save service information and access it without internet.",
downloadGuide: "📥 Save Guide",
onlineStatus: "🟢 Internet connection available",
offlineStatus: "🔴 No internet connection",
downloadSuccess: "✓ Guide saved successfully.",
downloadError: "Could not save the guide.",
noOfflineData: "No saved guide available.",
savedGuide: "✓ Saved guide is ready.",
        verifiedLabel: "✓ Verified",
pendingLabel: "⏳ Pending approval",
        favoritesTitle: "❤️ My Favorite Services",
favoritesDesc: "Access your saved services here.",
emptyFavorites: "You have no favorite services yet.",
        servicesTitle: "Explore Local Services",
servicesDesc: "Choose your city and the service category you need.",
allCities: "All Cities",
filterIstanbul: "Istanbul",
filterAthens: "Athens",
allCategories: "All Categories",
filterHealth: "Healthcare",
filterTransport: "Transportation",
filterEducation: "Education",
filterOfficial: "Public Services",
        welcome: "Welcome to your new city! 🌍",
        description: "Easily discover local services in your own language.",
        explore: "Explore Services",
        home: "Home",
        services: "Services",
        favorites: "Favorites",
        offline: "Offline Guide",

        chooseCity: "Choose Your City",
        istanbul: "🇹🇷 Istanbul",
        turkey: "Türkiye",
        athens: "🇬🇷 Athens",
        greece: "Greece",

        categories: "Service Categories",
        health: "🏥 Healthcare",
        healthDesc: "Hospitals and pharmacies",
        transport: "🚌 Transportation",
        transportDesc: "Metro, buses and public transport",
        education: "🎓 Education",
        educationDesc: "Schools and language courses",
        official: "🏛️ Public Services",
        officialDesc: "Municipal and immigration services",

        slogan: "An accessible city for everyone.",
        copyright: "© 2026 WelcomeEU | All rights reserved."
    },

    el: {
        offlineTitle: "📥 Οδηγός εκτός σύνδεσης",
offlineDesc: "Αποθηκεύστε πληροφορίες και αποκτήστε πρόσβαση χωρίς διαδίκτυο.",
downloadGuide: "📥 Αποθήκευση οδηγού",
onlineStatus: "🟢 Υπάρχει σύνδεση στο διαδίκτυο",
offlineStatus: "🔴 Δεν υπάρχει σύνδεση στο διαδίκτυο",
downloadSuccess: "✓ Ο οδηγός αποθηκεύτηκε.",
downloadError: "Η αποθήκευση απέτυχε.",
noOfflineData: "Δεν υπάρχει αποθηκευμένος οδηγός.",
savedGuide: "✓ Ο αποθηκευμένος οδηγός είναι έτοιμος.",
        verifiedLabel: "✓ Επαληθεύτηκε",
pendingLabel: "⏳ Αναμονή έγκρισης",
        favoritesTitle: "❤️ Οι αγαπημένες μου υπηρεσίες",
favoritesDesc: "Βρες εδώ τις αποθηκευμένες υπηρεσίες σου.",
emptyFavorites: "Δεν έχεις ακόμα αγαπημένες υπηρεσίες.",
        servicesTitle: "Ανακάλυψε τις τοπικές υπηρεσίες",
servicesDesc: "Επίλεξε την πόλη σου και την κατηγορία υπηρεσιών που χρειάζεσαι.",
allCities: "Όλες οι πόλεις",
filterIstanbul: "Κωνσταντινούπολη",
filterAthens: "Αθήνα",
allCategories: "Όλες οι κατηγορίες",
filterHealth: "Υγεία",
filterTransport: "Μεταφορές",
filterEducation: "Εκπαίδευση",
filterOfficial: "Δημόσιες υπηρεσίες",
        welcome: "Καλώς ήρθες στη νέα σου πόλη! 🌍",
        description: "Ανακάλυψε εύκολα τις τοπικές υπηρεσίες στη γλώσσα σου.",
        explore: "Εξερεύνησε τις υπηρεσίες",
        home: "Αρχική",
        services: "Υπηρεσίες",
        favorites: "Αγαπημένα",
        offline: "Οδηγός εκτός σύνδεσης",

        chooseCity: "Επίλεξε την πόλη σου",
        istanbul: "🇹🇷 Κωνσταντινούπολη",
        turkey: "Τουρκία",
        athens: "🇬🇷 Αθήνα",
        greece: "Ελλάδα",

        categories: "Κατηγορίες υπηρεσιών",
        health: "🏥 Υγεία",
        healthDesc: "Νοσοκομεία και φαρμακεία",
        transport: "🚌 Μεταφορές",
        transportDesc: "Μετρό, λεωφορεία και δημόσιες συγκοινωνίες",
        education: "🎓 Εκπαίδευση",
        educationDesc: "Σχολεία και μαθήματα γλώσσας",
        official: "🏛️ Δημόσιες υπηρεσίες",
        officialDesc: "Δημοτικές υπηρεσίες και υπηρεσίες μετανάστευσης",

        slogan: "Μια προσβάσιμη πόλη για όλους.",
        copyright: "© 2026 WelcomeEU | Με επιφύλαξη παντός δικαιώματος."
    }
};

const languageSelect = document.getElementById("language");

const cityFilter = document.getElementById("cityFilter");

const categoryFilter = document.getElementById("categoryFilter");
const serviceSearch = document.getElementById("serviceSearch");


// DİL DEĞİŞTİRME

function changeLanguage(selectedLanguage) {

    for (const key in translations[selectedLanguage]) {

        const element = document.getElementById(key);

        if (element) {
            element.textContent = translations[selectedLanguage][key];
        }
    }

    document.documentElement.lang = selectedLanguage;

    localStorage.setItem("selectedLanguage", selectedLanguage);
    if (serviceSearch) {

        const searchPlaceholders = {
            tr: "Hizmet ara...",
            en: "Search services...",
            el: "Αναζήτηση υπηρεσιών..."
        };
    
        serviceSearch.placeholder =
            searchPlaceholders[selectedLanguage];
    
        serviceSearch.setAttribute(
            "aria-label",
            searchPlaceholders[selectedLanguage]
        );
    }

    displayServices();
}


// HİZMET KARTLARINI GÖSTERME

function displayServices() {

    if (!servicesContainer) return;

    const lang =
        localStorage.getItem("selectedLanguage") || "tr";

    const customTranslations = JSON.parse(
        localStorage.getItem("customTranslations")
    ) || {};

    const serviceStatuses = JSON.parse(
        localStorage.getItem("serviceStatuses")
    ) || {};

    const selectedCity =
        cityFilter ? cityFilter.value : "all";

    const selectedCategory =
        categoryFilter ? categoryFilter.value : "all";

    const searchInput =
        document.getElementById("serviceSearch");

    const searchText = searchInput
        ? searchInput.value.trim().toLocaleLowerCase(lang)
        : "";

    const isFavoritesPage =
        window.location.pathname.endsWith("favorites.html");


    // HİZMETLERİ FİLTRELEME

    const filteredServices = services.filter(service => {

        const cityMatch =
            selectedCity === "all" ||
            service.city === selectedCity;

        const categoryMatch =
            selectedCategory === "all" ||
            service.category === selectedCategory;

        const favoriteMatch =
            !isFavoritesPage ||
            favorites.includes(service.id);

        const status = serviceStatuses[service.id] ||
            (service.verified ? "approved" : "pending");

        const statusMatch = status !== "rejected";

        const edited =
            customTranslations[service.id]?.[lang];

        const searchContent = [
            edited?.name || service.name[lang],
            edited?.description || service.description[lang],
            translations[lang][service.city]
        ].join(" ").toLocaleLowerCase(lang);

        const searchMatch =
            searchContent.includes(searchText);

        return cityMatch &&
            categoryMatch &&
            favoriteMatch &&
            statusMatch &&
            searchMatch;

    });


    // ESKİ KARTLARI TEMİZLEME

    servicesContainer.innerHTML = "";


    // SONUÇ BULUNAMADIĞINDA

    if (filteredServices.length === 0) {

        const emptyMessages = {
            tr: "Aramanıza uygun hizmet bulunamadı.",
            en: "No matching services found.",
            el: "Δεν βρέθηκαν αντίστοιχες υπηρεσίες."
        };

        const message = document.createElement("p");

        message.classList.add("empty-message");

        message.textContent = isFavoritesPage
            ? translations[lang].emptyFavorites
            : emptyMessages[lang];

        servicesContainer.appendChild(message);

        return;

    }


    // HİZMET KARTLARINI OLUŞTURMA

    filteredServices.forEach(service => {

        const card = document.createElement("div");

        card.classList.add(
            "service-card",
            "clickable-card"
        );

        card.addEventListener("click", function(event) {

            if (event.target.closest(".favorite-button")) {
                return;
            }

            window.location.href =
                "service-detail.html?id=" + service.id;

        });

        const isFavorite =
            favorites.includes(service.id);

        const custom =
            customTranslations[service.id]?.[lang];

        const serviceName =
            custom?.name || service.name[lang];

        const serviceDescription =
            custom?.description ||
            service.description[lang];

        const status = serviceStatuses[service.id] ||
            (service.verified ? "approved" : "pending");

        card.innerHTML = `
            <button class="favorite-button"
                onclick="toggleFavorite(${service.id})">
                ${isFavorite ? "❤️" : "🤍"}
            </button>

            <div class="service-icon">
                ${service.icon}
            </div>

            <h3 class="service-name"></h3>

            <p class="service-description"></p>

            <p>📍 ${translations[lang][service.city]}</p>

            <span class="status-label ${status}">
                ${status === "approved"
                    ? translations[lang].verifiedLabel
                    : translations[lang].pendingLabel}
            </span>
        `;

        card.querySelector(".service-name")
            .textContent = serviceName;

        card.querySelector(".service-description")
            .textContent = serviceDescription;

        servicesContainer.appendChild(card);

    });

}


// FAVORİ EKLEME VE ÇIKARMA

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(favoriteId => favoriteId !== id);

    } else {

        favorites.push(id);

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayServices();
}


// ŞEHİR VE KATEGORİ FİLTRELERİ

if (cityFilter && categoryFilter) {

    cityFilter.addEventListener("change", displayServices);

    categoryFilter.addEventListener("change", displayServices);

    const params = new URLSearchParams(window.location.search);

    const city = params.get("city");

    const category = params.get("category");

    if (city && ["istanbul", "athens"].includes(city)) {
        cityFilter.value = city;
    }

    if (category && ["health", "transport", "education", "official"].includes(category)) {
        categoryFilter.value = category;
    }
}


// KAYDEDİLEN DİLİ YÜKLEME

if (languageSelect) {

    languageSelect.addEventListener("change", function() {

        changeLanguage(languageSelect.value);

    });

    const savedLanguage = localStorage.getItem("selectedLanguage") || "tr";

    languageSelect.value = savedLanguage;

    changeLanguage(savedLanguage);
}


// JSON VERİLERİNİ YÜKLEME

if (servicesContainer) {

    fetch("services.json")

        .then(response => response.json())

        .then(data => {

            services = data;

            displayServices();

        })

        .catch(error => {

            console.error("Veriler yüklenemedi:", error);

        });
}
// SERVICE WORKER KAYDI

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./sw.js")

            .then(registration => {

                console.log(
                    "Service Worker başarıyla kaydedildi.",
                    registration
                );

            })

            .catch(error => {

                console.error(
                    "Service Worker hatası:",
                    error
                );

            });

    });

}
if (serviceSearch) {
    serviceSearch.addEventListener("input", displayServices);
}