
const detailContainer = document.getElementById(
    "detailContainer"
);

const detailParams = new URLSearchParams(
    window.location.search
);

const serviceId = Number(detailParams.get("id"));

let selectedService = null;
let serviceInfo = {};

const detailTranslations = {

    tr: {
        back: "← Hizmetlere Dön",
        about: "Hizmet Hakkında",
        map: "📍 Haritada Ara",
        notFound: "Hizmet bulunamadı.",
        error: "Hizmet bilgileri yüklenemedi."
    },

    en: {
        back: "← Back to Services",
        about: "About the Service",
        map: "📍 Search on Map",
        notFound: "Service not found.",
        error: "Service information could not be loaded."
    },

    el: {
        back: "← Επιστροφή στις υπηρεσίες",
        about: "Σχετικά με την υπηρεσία",
        map: "📍 Αναζήτηση στον χάρτη",
        notFound: "Η υπηρεσία δεν βρέθηκε.",
        error: "Αποτυχία φόρτωσης πληροφοριών."
    }

};

let detailError = false;


// HİZMETİ BULMA

// HİZMETİ BULMA

Promise.all([
    fetch("services.json").then(response => {
        if (!response.ok) {
            throw new Error("Hizmetler yüklenemedi");
        }
        return response.json();
    }),

    fetch("service-info.json").then(response => {
        if (!response.ok) {
            throw new Error("Detaylar yüklenemedi");
        }
        return response.json();
    })
])
.then(([data, info]) => {

    selectedService = data.find(
        service => service.id === serviceId
    );

    serviceInfo = info[serviceId] || {};

    displayServiceDetail();

})
.catch(error => {

    console.error(error);

    detailError = true;

    displayServiceDetail();

});

// HİZMET DETAYINI GÖSTERME

function displayServiceDetail() {

    const lang =
        localStorage.getItem("selectedLanguage") || "tr";

    const labels = detailTranslations[lang];

    document.getElementById("backToServices")
        .textContent = labels.back;

    if (detailError) {

        detailContainer.textContent = labels.error;
        return;

    }

    const statuses = JSON.parse(
        localStorage.getItem("serviceStatuses")
    ) || {};

    if (!selectedService ||
        statuses[serviceId] === "rejected") {

        detailContainer.textContent = labels.notFound;
        return;

    }

    const customTranslations = JSON.parse(
        localStorage.getItem("customTranslations")
    ) || {};

    const custom =
        customTranslations[serviceId]?.[lang];

    const name =
        custom?.name || selectedService.name[lang];

    const description =
        custom?.description ||
        selectedService.description[lang];

    const city =
        translations[lang][selectedService.city];

    const mapCity =
        selectedService.city === "istanbul"
        ? "Istanbul, Turkey"
        : "Athens, Greece";

    const mapQuery = encodeURIComponent(
        selectedService.name.en + " " + mapCity
    );

    detailContainer.innerHTML = `
        <div class="detail-card">

            <div class="detail-icon"></div>

            <h2 id="detailName"></h2>

            <p id="detailCity"></p>

            <hr>

            <h3 id="detailAbout"></h3>

            <p id="detailDescription"></p>
            <p id="additionalInfo"></p>
            <div id="contactContainer"></div>

<a id="websiteButton"
    class="detail-action website-action"
    target="_blank"
    rel="noopener noreferrer">
</a>

            <a id="mapButton"
                class="detail-action"
                target="_blank"
                rel="noopener noreferrer">
            </a>

        </div>
    `;

    detailContainer.querySelector(".detail-icon")
        .textContent = selectedService.icon;

    document.getElementById("detailName")
        .textContent = name;

    document.getElementById("detailCity")
        .textContent = "📍 " + city;

    document.getElementById("detailAbout")
        .textContent = labels.about;

    document.getElementById("detailDescription")
        .textContent = description;

    const mapButton =
        document.getElementById("mapButton");

    mapButton.textContent = labels.map;

    mapButton.href =
        "https://www.google.com/maps/search/?api=1&query="
        + mapQuery;
        document.getElementById("additionalInfo")
        .textContent = serviceInfo.info?.[lang] || "";
    
    const websiteButton =
        document.getElementById("websiteButton");
    
    if (serviceInfo.website) {
    
        websiteButton.href = serviceInfo.website;
    
        websiteButton.textContent =
            serviceInfo.button[lang] + " ↗";
    
    } else {
    
        websiteButton.style.display = "none";
    
    }
    
    if (serviceInfo.mapQuery) {
    
        mapButton.href =
            "https://www.google.com/maps/search/?api=1&query="
            + encodeURIComponent(serviceInfo.mapQuery);
    
    }
    displayContactInfo(serviceId, lang);
}


// DİL DEĞİŞİKLİĞİ

document.getElementById("language")
    .addEventListener("change", function () {

        if (selectedService || detailError) {
            displayServiceDetail();
        }

    });
