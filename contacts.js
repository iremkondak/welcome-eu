
const serviceContacts = {

    1: {
        institution: "MHRS",
        phone: "182",
        address: "",
        source: "https://mhrs.gov.tr/"
    },

    2: {
        institution: "İBB Çözüm Merkezi",
        phone: "153",
        address: "",
        source: "https://ibb.istanbul/ibb/iletisim/"
    },

    3: {
        institution: "İBB Çözüm Merkezi",
        phone: "153",
        address: "",
        source: "https://ibb.istanbul/ibb/iletisim/"
    },

    4: {
        institution: "İBB Çözüm Merkezi",
        phone: "153",
        address: "",
        source: "https://ibb.istanbul/ibb/iletisim/"
    },

    5: {
        institution: "YİMER",
        phone: "157",
        address: "",
        source: "https://yimer.gov.tr/"
    },

    7: {
        institution: "STASY",
        phone: "+30 214 414 6400",
        address: "Syntagma Metro Station, Athens",
        source: "https://www.stasy.gr/en/contact/"
    },

    8: {
        institution: "OASA",
        phone: "11185",
        address: "",
        source: "https://www.oasa.gr/en/passenger-service/contact/information/"
    },

    10: {
        institution: "Municipality of Athens",
        phone: "+30 210 528 7800",
        address: "Athinas 63, Athens 10552",
        source: "https://www.cityofathens.gr/en/contact-en/"
    }

};


const contactLabels = {

    tr: {
        title: "İletişim Bilgileri",
        institution: "İlgili kurum",
        address: "Adres",
        call: "Telefonla Ara",
        source: "Bilgi Kaynağı"
    },

    en: {
        title: "Contact Information",
        institution: "Relevant institution",
        address: "Address",
        call: "Call",
        source: "Information Source"
    },

    el: {
        title: "Στοιχεία επικοινωνίας",
        institution: "Αρμόδιος φορέας",
        address: "Διεύθυνση",
        call: "Τηλεφωνική κλήση",
        source: "Πηγή πληροφοριών"
    }

};


function displayContactInfo(id, lang) {

    const contact = serviceContacts[id];

    const container =
        document.getElementById("contactContainer");

    if (!container) return;

    container.innerHTML = "";

    if (!contact) return;

    const labels = contactLabels[lang];

    container.innerHTML = `
        <div class="contact-box">

            <h3>📋 ${labels.title}</h3>

            <p>
                🏢 ${labels.institution}:
                ${contact.institution}
            </p>

            ${contact.address ? `
                <p>
                    📍 ${labels.address}:
                    ${contact.address}
                </p>
            ` : ""}

            <p>📞 ${contact.phone}</p>

            <a class="detail-action call-action"
                href="tel:${contact.phone.replace(/\s/g, "")}">
                📞 ${labels.call}
            </a>

            <a class="source-link"
                href="${contact.source}"
                target="_blank"
                rel="noopener noreferrer">
                ${labels.source} ↗
            </a>

        </div>
    `;

}
