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

            const message = `طلب جديد - المدني للحلول التقنية

رقم الطلب: ${request.id}
نوع الطلب: ${request.type}
الاسم: ${request.name}
رقم العميل: ${request.phone}
التاريخ: ${request.createdAt}

التفاصيل:
${request.details}

يرجى مراجعة الطلب والتواصل مع العميل.`;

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
    handleForm("contactForm", () => {
        const businessFieldEl = document.getElementById("businessField");
        const businessField = businessFieldEl ? businessFieldEl.value : "غير محدد";

        return {
            type: "طلب مشروع جديد",
            name: document.getElementById("company").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            details:
                "مجال النشاط: " + businessField +
                "\nالخدمة المطلوبة: " + document.getElementById("siteType").value +
                "\nتفاصيل المشروع: " + (document.getElementById("message").value.trim() || "لا توجد تفاصيل"),
        };
    });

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
