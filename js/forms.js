(function () {
    "use strict";

    const messages = {
        th: {
            invalid: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน",
            sending: "กำลังส่งข้อมูล...",
            success: "ส่งข้อมูลเรียบร้อยแล้ว ทีมงานจะติดต่อกลับโดยเร็วที่สุด",
            error: "ไม่สามารถส่งข้อมูลได้ในขณะนี้ กรุณาลองอีกครั้งหรือติดต่อทางอีเมล",
            submit: "ส่งข้อมูล"
        },
        en: {
            invalid: "Please complete all required fields.",
            sending: "Sending...",
            success: "Thank you. Your enquiry has been sent and our team will respond as soon as possible.",
            error: "We could not send your enquiry. Please try again or contact us by email.",
            submit: "Submit"
        }
    };

    function setStatus(status, state, text) {
        status.className = "form-status is-" + state;
        status.textContent = text;
    }

    function addEmailFallback(status) {
        const link = document.createElement("a");
        link.href = "mailto:Estimate@ssintegration.co.th";
        link.className = "form-status-link";
        link.textContent = "Estimate@ssintegration.co.th";
        status.append(document.createTextNode(" "), link);
    }

    document.querySelectorAll(".lead-form").forEach(function (form) {
        const language = form.dataset.lang === "en" ? "en" : "th";
        const copy = messages[language];
        const status = form.querySelector(".form-status");
        const submit = form.querySelector('button[type="submit"]');
        const defaultSubmitText = submit ? submit.textContent.trim() : copy.submit;
        const service = form.querySelector('[name="service"]');
        const requestedService = new URLSearchParams(window.location.search).get("service");

        if (service && requestedService) {
            const matchingOption = Array.from(service.options).find(function (option) {
                return option.value === requestedService;
            });
            if (matchingOption) service.value = requestedService;
        }

        form.addEventListener("submit", async function (event) {
            event.preventDefault();
            form.classList.add("was-validated");

            const honeypot = form.querySelector('[name="_honey"]');
            if (honeypot && honeypot.value) {
                form.reset();
                return;
            }

            if (!form.checkValidity()) {
                const firstInvalid = form.querySelector(":invalid");
                if (firstInvalid) firstInvalid.focus();
                if (status) setStatus(status, "error", copy.invalid);
                return;
            }

            if (submit) {
                submit.disabled = true;
                submit.textContent = copy.sending;
            }
            if (status) setStatus(status, "sending", copy.sending);

            const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
            const payload = Object.fromEntries(new FormData(form).entries());
            payload._url = window.location.href;

            try {
                const response = await fetch(endpoint, {
                    method: "POST",
                    body: JSON.stringify(payload),
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    }
                });

                if (!response.ok) throw new Error("Form submission failed");

                form.reset();
                form.classList.remove("was-validated");
                if (status) setStatus(status, "success", copy.success);
            } catch (error) {
                if (status) {
                    setStatus(status, "error", copy.error);
                    addEmailFallback(status);
                }
            } finally {
                if (submit) {
                    submit.disabled = false;
                    submit.textContent = defaultSubmitText;
                }
            }
        });
    });
})();
