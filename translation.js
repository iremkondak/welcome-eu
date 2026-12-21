let translationServices = [];

const translationService = document.getElementById(
    "translationService"
);

const translationLanguage = document.getElementById(
    "translationLanguage"
);

const translationName = document.getElementById(
    "translationName"
);

const translationDescription = document.getElementById(
    "translationDescription"
);

const translationStatus = document.getElementById(
    "translationStatus"
);

const customTranslations = JSON.parse(
    localStorage.getItem("customTranslations")
) || {};


// HİZMETLERİ YÜKLEME

fetch("services.json")
    .then(response => response.json())
    .then(data => {

        translationServices = data;

        data.forEach(service => {

            const option = document.createElement("option");

            option.value = service.id;

            option.textContent = service.name.tr;

            translationService.appendChild(option);

        });

        loadTranslation();

    })
    .catch(error => {
        console.error("Hizmetler yüklenemedi:", error);
    });


// SEÇİLEN ÇEVİRİYİ GÖSTERME

function loadTranslation() {

    const id = Number(translationService.value);

    const lang = translationLanguage.value;

    const service = translationServices.find(
        item => item.id === id
    );

    if (!service) return;

    const custom = customTranslations[id]?.[lang];

    translationName.value =
        custom?.name || service.name[lang];

    translationDescription.value =
        custom?.description || service.description[lang];

    translationStatus.textContent = "";
}


// ÇEVİRİYİ KAYDETME

function saveTranslation() {

    const id = Number(translationService.value);

    const lang = translationLanguage.value;

    const name = translationName.value.trim();

    const description = translationDescription.value.trim();

    if (!translationServices.some(item => item.id === id)) {
        translationStatus.textContent =
            "Lütfen bir hizmet seçin.";
        return;
    }

    if (!name || !description) {

        translationStatus.textContent =
            "Lütfen tüm alanları doldurun.";

        return;
    }

    if (!customTranslations[id]) {
        customTranslations[id] = {};
    }

    customTranslations[id][lang] = {
        name: name,
        description: description
    };

    localStorage.setItem(
        "customTranslations",
        JSON.stringify(customTranslations)
    );

    translationStatus.textContent =
        "✓ Çeviri başarıyla kaydedildi.";
}


// OLAY DİNLEYİCİLERİ

translationService.addEventListener(
    "change",
    loadTranslation
);

translationLanguage.addEventListener(
    "change",
    loadTranslation
);

document.getElementById("saveTranslation")
    .addEventListener("click", saveTranslation);