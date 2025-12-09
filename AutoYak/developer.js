// Разработчик сайта
const developerBtn = document.getElementById("developer-btn");
const developerModal = document.getElementById("developer-modal");
const closeDeveloperModal = document.getElementById("close-developer-modal");

if (developerBtn && developerModal) {
    // Открытие модального окна
    developerBtn.addEventListener("click", () => {
        developerModal.style.display = "flex";
    });
    
    // Закрытие модального окна
    closeDeveloperModal.addEventListener("click", () => {
        developerModal.style.display = "none";
    });
    
    // Закрытие при клике вне окна
    window.addEventListener("click", (e) => {
        if (e.target === developerModal) {
            developerModal.style.display = "none";
        }
    });
    
    // Закрытие при нажатии Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && developerModal.style.display === "flex") {
            developerModal.style.display = "none";
        }
    });
}