
document.addEventListener("DOMContentLoaded", () => {

    // إعدادات الموقع
    const WHATSAPP_NUMBER = "9665081288456";
    const STORAGE_KEY = "almadani_requests";

    // قراءة الطلبات المحفوظة
    function getRequests() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    // حفظ الطلبات
    function saveRequests(requests) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    }

    // إنشاء رقم طلب
    function generateRequestNumber() {
        return "MD-" + Date.now().toString().slice(-8);
    }

    // إرسال الطلب إلى واتساب
    function sendWhatsApp(message) {
        const url =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);

        window.open(url, "_blank", "noopener,noreferrer");
    }

    // إنشاء طلب جديد
    function createRequest(data) {

        const request = {
            id: generateRequestNumber(),
            type: data.type,
            name: data.name,
            phone: data.phone,
            details: data.details,
            status: "تم استلام الطلب",
            createdAt: new Date().toLocaleString("ar-SA"),
        };

        const requests = getRequests();
        requests.push(request);
        saveRequests(requests);

        return request;
    }

    // معالجة جميع النماذج
    function handleForm(formId, getData) {

        const form = document.getElementById(formId);

        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const data = getData();

            if (!data.name || !data.phone || !data.details) {
                alert("يرجى تعبئة البيانات المطلوبة");
                return;
            }

            const request = createRequest(data);

            const message = `
طلب جديد - المدني للحلول التقنية

رقم الطلب: ${request.id}

نوع الطلب: ${request.type}

الاسم: ${request.name}

رقم العميل: ${request.phone}

التاريخ: ${request.createdAt}

التفاصيل:
${request.details}

يرجى مراجعة الطلب والتواصل مع العميل.
            `;

            alert(
                "تم تسجيل طلبك بنجاح.\n" +
                "رقم الطلب: " + request.id +
                "\nاحتفظ بهذا الرقم لمتابعة طلبك."
            );

            sendWhatsApp(message);

            form.reset();
        });
    }

    // طلب مشروع جديد
    handleForm("contactForm", () => ({
        type: "طلب مشروع جديد",
        name: document.getElementById("company").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        details:
            "مجال النشاط: " +
            (document.getElementById("businessField").value || "غير محدد") +
            "\nالخدمة المطلوبة: " +
            document.getElementById("siteType").value +
            "\nتفاصيل المشروع: " +
            (document.getElementById("message").value || "لا توجد تفاصيل"),
    }));

    // طلب صيانة
    handleForm("maintenanceForm", () => ({
        type: "طلب صيانة",
        name: document.getElementById("maintenanceName").value.trim(),
        phone: document.getElementById("maintenancePhone").value.trim(),
        details:
            "نوع الصيانة: " +
            document.getElementById("maintenanceType").value +
            "\nالمشكلة: " +
            document.getElementById("maintenanceDetails").value.trim(),
    }));

    // طلب دعم فني
    handleForm("supportForm", () => ({
        type: "تذكرة دعم فني",
        name: document.getElementById("supportName").value.trim(),
        phone: document.getElementById("supportPhone").value.trim(),
        details:
            "موضوع التذكرة: " +
            document.getElementById("supportSubject").value +
            "\nالتفاصيل: " +
            document.getElementById("supportDetails").value.trim(),
    }));

    // متابعة الطلبات
    const trackingForm = document.getElementById("trackingForm");

    if (trackingForm) {

        trackingForm.addEventListener("submit", event => {

            event.preventDefault();

            const number = document
                .getElementById("trackingNumber")
                .value.trim()
                .toUpperCase();

            const result = document.getElementById("trackingResult");

            const request = getRequests().find(
                item => item.id.toUpperCase() === number
            );

            result.replaceChildren();

            if (!request) {

                const message = document.createElement("p");
                message.textContent =
                    "لم يتم العثور على الطلب. تأكد من رقم الطلب أو تواصل مع الدعم الفني.";

                result.appendChild(message);
                return;
            }

            const card = document.createElement("div");
            card.className = "result-card";

            const title = document.createElement("h3");
            title.textContent = "رقم الطلب: " + request.id;

            const type = document.createElement("p");
            type.textContent = "نوع الطلب: " + request.type;

            const status = document.createElement("p");
            status.className = "result-status";
            status.textContent = "حالة الطلب: " + request.status;

            const date = document.createElement("p");
            date.textContent = "تاريخ الطلب: " + request.createdAt;

            const details = document.createElement("p");
            details.textContent = "تفاصيل الطلب: " + request.details;

            card.append(title, type, status, date, details);
            result.appendChild(card);

        });
    }

    // القائمة في الجوال
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
            });
        });
    }

});
