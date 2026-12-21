const offlineContainer = document.getElementById("offlineContainer");

const downloadButton = document.getElementById("downloadGuide");

const connectionStatus = document.getElementById("connectionStatus");

const downloadStatus = document.getElementById("downloadStatus");

let offlineMessage = "";


// İNTERNET BAĞLANTISINI KONTROL ETME

function checkConnection() {

    const lang = localStorage.getItem("selectedLanguage") || "tr";

    connectionStatus.textContent = navigator.onLine
        ? translations[lang].onlineStatus
        : translations[lang].offlineStatus;

    downloadButton.disabled = !navigator.onLine;
}


// REHBERİ KAYDETME

async function downloadOfflineGuide() {

    try {

        const response = await fetch("services.json");

        if (!response.ok) {
            throw new Error("Veriler yüklenemedi");
        }

        const originalData = await response.json();

const customTranslations = JSON.parse(
    localStorage.getItem("customTranslations")
) || {};

const data = originalData.map(service => {

    const custom = customTranslations[service.id] || {};

    const updatedService = {
        ...service,
        name: { ...service.name },
        description: { ...service.description }
    };

    ["tr", "en", "el"].forEach(lang => {

        if (custom[lang]) {

            updatedService.name[lang] =
                custom[lang].name;

            updatedService.description[lang] =
                custom[lang].description;

        }

    });

    return updatedService;

});

        const statuses = JSON.parse(
            localStorage.getItem("serviceStatuses")
        ) || {};

        const verifiedData = data.filter(service => {

            const status = statuses[service.id] ||
                (service.verified ? "approved" : "pending");

            return status === "approved";

        });

        localStorage.setItem(
            "offlineServices",
            JSON.stringify(verifiedData)
        );

        offlineMessage = "downloadSuccess";

        displayOfflineGuide();

    } catch (error) {

        offlineMessage = "downloadError";

        displayOfflineGuide();

        console.error(error);
    }
}


// KAYDEDİLEN HİZMETLERİ GÖSTERME

function displayOfflineGuide() {

    const lang = localStorage.getItem("selectedLanguage") || "tr";

    const savedServices = JSON.parse(
        localStorage.getItem("offlineServices")
    );

    offlineContainer.innerHTML = "";

    downloadStatus.textContent = offlineMessage
        ? translations[lang][offlineMessage]
        : savedServices
            ? translations[lang].savedGuide
            : "";

    if (!savedServices || savedServices.length === 0) {

        offlineContainer.innerHTML = `
            <p class="empty-message">
                ${translations[lang].noOfflineData}
            </p>
        `;

        return;
    }

    savedServices.forEach(service => {

        const card = document.createElement("div");

        card.classList.add("service-card", "clickable-card");

card.addEventListener("click", function () {

    window.location.href =
        "service-detail.html?id=" + service.id;

});

        card.innerHTML = `
            <div class="service-icon">${service.icon}</div>

            <h3 class="service-name"></h3>

<p class="service-description"></p>
            <p>📍 ${translations[lang][service.city]}</p>
        `;
        card.querySelector(".service-name").textContent =
        service.name[lang];
    
    card.querySelector(".service-description").textContent =
        service.description[lang];
        offlineContainer.appendChild(card);

    });
}


// OLAY DİNLEYİCİLERİ

downloadButton.addEventListener(
    "click",
    downloadOfflineGuide
);

window.addEventListener("online", checkConnection);

window.addEventListener("offline", checkConnection);

document.getElementById("language").addEventListener(
    "change",
    function() {
        checkConnection();
        displayOfflineGuide();
    }
);


// SAYFA AÇILDIĞINDA

checkConnection();

displayOfflineGuide();