// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme") || "light";
if (currentTheme === "dark") document.body.classList.add("dark-mode");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// Mobile menu
const mobileMenu = document.querySelector(".mobile-menu");
const mobileNav = document.querySelector(".mobile-nav");

// Функция для закрытия мобильного меню
function closeMobileMenu() {
    mobileNav.classList.remove("active");
    const menuIcon = mobileMenu.querySelector("i");
    menuIcon.classList.remove("fa-times");
    menuIcon.classList.add("fa-bars");
    document.body.style.overflow = "auto";
}

// Открытие/закрытие мобильного меню
mobileMenu.addEventListener("click", () => {
    const isActive = mobileNav.classList.contains("active");
    const menuIcon = mobileMenu.querySelector("i");
    
    if (!isActive) {
        // Открываем меню
        mobileNav.classList.add("active");
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-times");
        document.body.style.overflow = "hidden";
    } else {
        // Закрываем меню
        closeMobileMenu();
    }
});

// Закрытие меню при клике на ссылки
const mobileNavLinks = mobileNav.querySelectorAll(".nav-link");
mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
        closeMobileMenu();
    });
});

// Закрытие меню при клике вне его области
document.addEventListener("click", (e) => {
    if (mobileNav.classList.contains("active") && 
        !mobileNav.contains(e.target) && 
        !mobileMenu.contains(e.target)) {
        closeMobileMenu();
    }
});

// Calendar and Schedule
const calendarGrid = document.querySelector(".calendar-grid");
const calendarHeader = document.querySelector(".calendar-header h3");
const prevMonthBtn = document.getElementById("prev-month");
const nextMonthBtn = document.getElementById("next-month");
let scheduleData = JSON.parse(localStorage.getItem('inspectionSchedule')) || {};
let currentActiveDate = null;

// Month names in Russian
const monthNames = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

// Get current date
const now = new Date();
let currentMonth = now.getMonth();
let currentYear = now.getFullYear();
let currentDay = now.getDate();

// Check if user is admin
function isAdminLoggedIn() {
  return localStorage.getItem("adminLoggedIn") === "true";
}

// Function to update calendar header
function updateCalendarHeader() {
  calendarHeader.textContent = `${monthNames[currentMonth]} ${currentYear}`;
}

// Function to generate calendar for specific month/year
function generateCalendar(year, month) {
  calendarGrid.innerHTML = '';
  
  // Add day headers
  ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].forEach(day => {
    const dayElement = document.createElement("div");
    dayElement.classList.add("calendar-day");
    dayElement.textContent = day;
    calendarGrid.appendChild(dayElement);
  });
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startingDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
  
  // Add empty cells for days before the first day
  for (let i = 0; i < startingDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.classList.add("calendar-date", "empty");
    calendarGrid.appendChild(emptyCell);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateElement = document.createElement("div");
    dateElement.classList.add("calendar-date");
    dateElement.textContent = day;
    
    const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    
    // Highlight today's date
    if (year === now.getFullYear() && month === now.getMonth() && day === currentDay) {
      dateElement.classList.add("today");
    }
    
    // Check if date has schedule data
    if (scheduleData[dateString]) {
      const freeSlots = Object.values(scheduleData[dateString]).filter(status => status === "free").length;
      const busySlots = Object.values(scheduleData[dateString]).filter(status => status === "busy").length;
      dateElement.classList.add(freeSlots > busySlots ? "free" : "busy");
    }
    
    dateElement.addEventListener("click", () => {
      document.querySelectorAll(".calendar-date").forEach(el => el.classList.remove("active"));
      dateElement.classList.add("active");
      currentActiveDate = dateString;
      updateTimeSlots(dateString);
    });
    
    calendarGrid.appendChild(dateElement);
  }
  
  // Update calendar header
  updateCalendarHeader();
  
  // Auto-select today's date or first available date
  setTimeout(() => {
    const todayElement = document.querySelector('.calendar-date.today');
    if (todayElement) {
      todayElement.click();
    } else {
      // If today not in this month, select first day
      const firstDateElement = document.querySelector('.calendar-date:not(.empty)');
      if (firstDateElement) {
        firstDateElement.click();
      }
    }
  }, 100);
}

// Function to update time slots
function updateTimeSlots(dateString) {
  const timeSlotsContainer = document.getElementById('time-slots-list');
  timeSlotsContainer.innerHTML = '';
  
  // Get schedule for date or create default
  const daySchedule = scheduleData[dateString] || {
    "09:00": "free", "10:00": "free", "11:00": "free", "12:00": "free",
    "13:00": "free", "14:00": "free", "15:00": "free", "16:00": "free", "17:00": "free"
  };
  
  // Create time slots
  const times = ["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"];
  
  const isAdmin = isAdminLoggedIn();
  
  times.forEach(time => {
    const slot = document.createElement('div');
    const status = daySchedule[time] || "free";
    slot.className = `time-slot ${status}`;
    slot.innerHTML = `<span class="time">${time}</span><span class="status">${status === "free" ? "Свободно" : "Занято"}</span>`;
    
    // Если пользователь не администратор - запрещаем клики
    if (!isAdmin) {
      // Для гостей отключаем все клики
      slot.style.cursor = "not-allowed";
      slot.style.opacity = "0.7";
      slot.title = "Запись через телефон или WhatsApp";
      
      // Для свободных слотов показываем сообщение о записи
      if (status === "free") {
        slot.addEventListener('click', (e) => {
          e.preventDefault();
          alert("Для записи на технический осмотр позвоните по телефону или напишите в WhatsApp");
        });
      } else {
        // Для занятых слотов показываем сообщение о занятости
        slot.addEventListener('click', (e) => {
          e.preventDefault();
          alert("Это время уже занято");
        });
      }
    } else {
      // Администраторы могут видеть, но не могут записываться через клик
      slot.style.cursor = "default";
      slot.title = "Изменить статус можно в админ-панели";
      
      slot.addEventListener('click', (e) => {
        e.preventDefault();
        alert("Для изменения статуса времени используйте админ-панель");
      });
    }
    
    timeSlotsContainer.appendChild(slot);
  });
  
  // Если пользователь не администратор, показываем сообщение
  if (!isAdmin) {
    const message = document.createElement('div');
    message.className = 'guest-message';
    message.innerHTML = `
      <div style="text-align: center; margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid var(--secondary);">
        <p style="margin: 0; font-size: 0.9rem; color: #666;">
          <i class="fas fa-info-circle" style="color: var(--secondary); margin-right: 5px;"></i>
          Для записи на технический осмотр позвоните по телефону или напишите в WhatsApp
        </p>
      </div>
    `;
    timeSlotsContainer.appendChild(message);
  }
}


// Parallax Slideshow
document.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.parallax-slides .slide');
  let currentSlide = 0;
  const slideInterval = 5000; // 5 секунд
  
  if (slides.length === 0) return;
  
  function nextSlide() {
    // Скрываем текущий слайд
    slides[currentSlide].classList.remove('active');
    
    // Переходим к следующему
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Показываем новый слайд
    slides[currentSlide].classList.add('active');
  }
  
  // Запускаем автоматическую смену слайдов
  let slideTimer = setInterval(nextSlide, slideInterval);
  
  // Пауза при наведении мыши
  const parallaxSection = document.querySelector('.parallax');
  parallaxSection.addEventListener('mouseenter', () => {
    clearInterval(slideTimer);
  });
  
  parallaxSection.addEventListener('mouseleave', () => {
    slideTimer = setInterval(nextSlide, slideInterval);
  });
  
  // Пауза на мобильных устройствах при касании
  let touchStartTime;
  parallaxSection.addEventListener('touchstart', () => {
    touchStartTime = Date.now();
    clearInterval(slideTimer);
  });
  
  parallaxSection.addEventListener('touchend', () => {
    const touchDuration = Date.now() - touchStartTime;
    // Возобновляем только если касание было коротким (не свайп)
    if (touchDuration < 300) {
      slideTimer = setInterval(nextSlide, slideInterval);
    }
  });
});



// Function to reset to current month
function resetToCurrentMonth() {
  currentMonth = now.getMonth();
  currentYear = now.getFullYear();
  generateCalendar(currentYear, currentMonth);
}

// Navigation between months
prevMonthBtn.addEventListener("click", () => {
  if (currentMonth === 0) {
    currentMonth = 11;
    currentYear--;
  } else {
    currentMonth--;
  }
  generateCalendar(currentYear, currentMonth);
});

nextMonthBtn.addEventListener("click", () => {
  if (currentMonth === 11) {
    currentMonth = 0;
    currentYear++;
  } else {
    currentMonth++;
  }
  generateCalendar(currentYear, currentMonth);
});

// Admin Panel
const adminAccess = document.getElementById("admin-access");
const adminLoginModal = document.getElementById("admin-login-modal");
const adminPanelModal = document.getElementById("admin-panel-modal");
const scheduleModal = document.getElementById("schedule-modal");
const saveScheduleBtn = document.getElementById("save-schedule");

// Show admin button only if logged in
if (localStorage.getItem("adminLoggedIn") === "true") {
  adminAccess.style.display = 'flex';
  setTimeout(() => adminAccess.classList.add('compact'), 3000);
}

adminAccess.addEventListener("click", () => {
  adminAccess.classList.remove('compact');
  adminLoginModal.style.display = "flex";
  setTimeout(() => adminAccess.classList.add('compact'), 5000);
});

document.getElementById("admin-login-btn").addEventListener("click", () => {
  const login = document.getElementById("admin-login").value;
  const password = document.getElementById("admin-password").value;
  
  if (login === "Авто" && password === "123") {
    adminLoginModal.style.display = "none";
    adminPanelModal.style.display = "flex";
    adminAccess.style.display = 'flex';
    localStorage.setItem("adminLoggedIn", "true");
    // Clear input fields
    document.getElementById("admin-login").value = "";
    document.getElementById("admin-password").value = "";
    
    // Обновляем временные слоты
    if (currentActiveDate) {
      updateTimeSlots(currentActiveDate);
    }
  } else {
    alert("Неверный логин или пароль!");
    document.getElementById("admin-password").value = "";
  }
});

// Schedule editing
document.getElementById("edit-schedule-admin").addEventListener("click", () => {
  adminPanelModal.style.display = "none";
  scheduleModal.style.display = "flex";
  
  // Set current active date in input field
  if (currentActiveDate) {
    document.getElementById("edit-date").value = currentActiveDate;
  }
  
  // Set current time in input field
  const nowTime = new Date();
  const currentHour = nowTime.getHours();
  let nearestTime = "09:00";
  
  // Find nearest available time slot
  if (currentHour >= 9 && currentHour < 17) {
    nearestTime = `${currentHour.toString().padStart(2, '0')}:00`;
  } else if (currentHour < 9) {
    nearestTime = "09:00";
  } else {
    nearestTime = "17:00";
  }
  
  document.getElementById("edit-time").value = nearestTime;
});

saveScheduleBtn.addEventListener("click", () => {
  const password = document.getElementById("schedule-admin-password").value;
  const date = document.getElementById("edit-date").value;
  const time = document.getElementById("edit-time").value;
  const status = document.getElementById("edit-status").value;
  
  if (password === "texosmotr14yak") {
    if (!scheduleData[date]) scheduleData[date] = {};
    scheduleData[date][time] = status;
    localStorage.setItem('inspectionSchedule', JSON.stringify(scheduleData));
    scheduleModal.style.display = "none";
    alert("График успешно обновлен!");
    
    // Clear password field
    document.getElementById("schedule-admin-password").value = "";
    
    // Refresh calendar
    generateCalendar(currentYear, currentMonth);
    
    // Update time slots if edited date is active
    if (currentActiveDate === date) {
      updateTimeSlots(date);
    }
  } else {
    alert("Неверный пароль!");
    document.getElementById("schedule-admin-password").value = "";
  }
});

// Close modals functions
document.getElementById("cancel-admin-login").addEventListener("click", () => adminLoginModal.style.display = "none");
document.getElementById("cancel-edit").addEventListener("click", () => scheduleModal.style.display = "none");
document.getElementById("close-admin-panel").addEventListener("click", () => {
  adminPanelModal.style.display = "none";
  // Hide admin button after logout
  adminAccess.style.display = 'none';
  adminAccess.classList.remove('compact');
  localStorage.removeItem("adminLoggedIn");
  
  // Обновляем временные слоты
  if (currentActiveDate) {
    updateTimeSlots(currentActiveDate);
  }
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === adminLoginModal) adminLoginModal.style.display = 'none';
  if (e.target === adminPanelModal) adminPanelModal.style.display = 'none';
  if (e.target === scheduleModal) scheduleModal.style.display = 'none';
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  // Always start with current month
  resetToCurrentMonth();
  
  // Add event listener for reset button (optional)
  const resetBtn = document.createElement("button");
  resetBtn.innerHTML = '<i class="fas fa-calendar-day"></i>';
  resetBtn.title = "Перейти к текущему месяцу";
  resetBtn.style.cssText = `
    background: var(--secondary);
    color: white;
    border: none;
    border-radius: 4px;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-left: 5px;
  `;
  resetBtn.addEventListener("click", resetToCurrentMonth);
  resetBtn.addEventListener("mouseenter", () => {
    resetBtn.style.background = "#4a8c32";
  });
  resetBtn.addEventListener("mouseleave", () => {
    resetBtn.style.background = "var(--secondary)";
  });
  
  // Add reset button to calendar navigation
  if (calendarNav) {
    calendarNav.appendChild(resetBtn);
  }
});

// Добавим CSS для гостевого сообщения
const style = document.createElement('style');
style.textContent = `
  .time-slot[style*="cursor: not-allowed"]:hover {
    transform: none !important;
    box-shadow: none !important;
  }
  
  .guest-message {
    grid-column: 1 / -1;
    margin-top: 20px;
  }
  
  /* Стили для занятых слотов */
  .time-slot.busy {
    cursor: not-allowed !important;
    opacity: 0.7 !important;
  }
  
  /* Стили для свободных слотов у гостей */
  .time-slot.free:not(:has(+ .admin-controls)) {
    cursor: not-allowed !important;
    opacity: 0.7 !important;
  }
`;
document.head.appendChild(style);