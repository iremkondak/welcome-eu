let adminServices = [];

const adminContainer = document.getElementById("adminContainer");

const savedStatuses = JSON.parse(
    localStorage.getItem("serviceStatuses")
) || {};


// JSON VERİLERİNİ YÜKLEME

fetch("services.json")
    .then(response => response.json())
    .then(data => {

        adminServices = data.map(service => {

            return {
                ...service,
                status: savedStatuses[service.id] ||
                    (service.verified ? "approved" : "pending")
            };

        });

        displayAdminServices();

    })
    .catch(error => {
        console.error("Veriler yüklenemedi:", error);
    });


// YÖNETİCİ PANELİNİ GÜNCELLEME

function displayAdminServices() {

    const approved = adminServices.filter(
        service => service.status === "approved"
    );

    const pending = adminServices.filter(
        service => service.status === "pending"
    );

    document.getElementById("totalServices").textContent =
        adminServices.length;

    document.getElementById("verifiedServices").textContent =
        approved.length;

    document.getElementById("pendingServices").textContent =
        pending.length;

    adminContainer.innerHTML = "";

    if (pending.length === 0) {

        adminContainer.innerHTML = `
            <p class="empty-message">
                Onay bekleyen hizmet bulunmuyor. ✅
            </p>
        `;

        return;
    }

    pending.forEach(service => {

        const card = document.createElement("div");

        card.classList.add("admin-service");

        card.innerHTML = `
            <h3>${service.icon} ${service.name.tr}</h3>

            <p>${service.description.tr}</p>

            <p>📍 ${service.city === "istanbul" ? "İstanbul" : "Atina"}</p>

            <p>⏳ Onay Bekliyor</p>

            <button class="approve-button"
                onclick="updateStatus(${service.id}, 'approved')">
                ✓ Onayla
            </button>

            <button class="reject-button"
                onclick="updateStatus(${service.id}, 'rejected')">
                ✕ Reddet
            </button>
        `;

        adminContainer.appendChild(card);

    });
}


// ONAYLAMA VE REDDETME

function updateStatus(id, status) {

    const service = adminServices.find(
        service => service.id === id
    );

    if (!service) return;

    service.status = status;

    savedStatuses[id] = status;

    localStorage.setItem(
        "serviceStatuses",
        JSON.stringify(savedStatuses)
    );

    displayAdminServices();
}