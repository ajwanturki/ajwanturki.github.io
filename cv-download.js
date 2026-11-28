
(() => {
    const button = document.getElementById("cv-download");
    if (!button) return;

    let downloading = false;

    button.addEventListener("click", async (event) => {
        event.preventDefault();
        if (downloading) return;

        downloading = true;
        button.setAttribute("aria-busy", "true");

        try {
            const response = await fetch(button.href);

            if (!response.ok) {
                throw new Error("Download failed");
            }

            const data = await response.arrayBuffer();

            const blob = new Blob(
                [data],
                { type: "application/octet-stream" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "Ajwan-Turki-CV.pdf";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 60000);

        } catch (error) {
            const arabic = document.documentElement.lang === "ar";

            alert(arabic
                ? "تعذّر تحميل الملف. يرجى المحاولة مجددًا."
                : "Unable to download the CV. Please try again.");

        } finally {
            downloading = false;
            button.removeAttribute("aria-busy");
        }
    });
})();
