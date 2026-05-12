// 1. Sayfa İçi Yumuşak Kaydırma (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        if(targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 2. Modallar (Açılır Pencereler) İşlemleri
const modal = document.getElementById("appointmentModal");
const visionModal = document.getElementById("visionModal");
const randevuBtn = document.getElementById("randevuBtn");
const heroRandevuBtn = document.getElementById("heroRandevuBtn");
const moreInfoBtn = document.getElementById("moreInfoBtn");
const closeBtn = document.querySelector(".close-btn");
const visionCloseBtn = document.querySelector(".vision-close-btn");
const form = document.getElementById("appointmentForm");

// Randevu Modalı
if (modal) {
    const openModal = (e) => {
        e.preventDefault();
        modal.style.display = "flex";
    };

    if(randevuBtn) randevuBtn.addEventListener("click", openModal);
    if(heroRandevuBtn) heroRandevuBtn.addEventListener("click", openModal);

    if(closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
        if (e.target === visionModal) visionModal.style.display = "none";
    });

}

// Vizyon Modalı
if (visionModal && moreInfoBtn) {
    moreInfoBtn.addEventListener("click", (e) => {
        e.preventDefault();
        visionModal.style.display = "flex";
    });

    if(visionCloseBtn) {
        visionCloseBtn.addEventListener("click", () => {
            visionModal.style.display = "none";
        });
    }
}

if (form) {
    // Form doldurulup "Onayla"ya basıldığında yapılacaklar
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Sayfanın yenilenmesini durdur
        
        const name = document.getElementById("apptName") ? document.getElementById("apptName").value : "";
        const email = document.getElementById("apptEmail") ? document.getElementById("apptEmail").value : "";
        const date = document.getElementById("apptDate") ? document.getElementById("apptDate").value : "";
        const subject = document.getElementById("apptSubject") ? document.getElementById("apptSubject").value : "";
        const message = document.getElementById("apptMessage") ? document.getElementById("apptMessage").value : "";
        
        const mailToLink = `mailto:iletisim@arcvision.com?subject=Randevu Talebi: ${encodeURIComponent(subject)}&body=Ad: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0ATarih: ${encodeURIComponent(date)}%0AMesaj:%0A${encodeURIComponent(message)}`;
        
        window.location.href = mailToLink;
        
        // Kullanıcıya başarılı mesajı ver
        alert("E-posta uygulamanız açılıyor... Lütfen talebinizi gönderin. Bize ulaştığınız için teşekkürler!");
        
        // Formu temizle ve pencereyi kapat
        form.reset();
        modal.style.display = "none";
    });
}

// 3. Dark/Light Mode
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const icon = themeToggle ? themeToggle.querySelector("i") : null;

if (themeToggle && icon) {
    // Check local storage for theme
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        if (body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        } else {
            localStorage.setItem("theme", "light");
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        }
    });
}

// 4. AI Chatbot
const chatbotTrigger = document.getElementById("chatbotTrigger");
const chatbotContainer = document.getElementById("chatbotContainer");
const closeChatbot = document.getElementById("closeChatbot");
const chatbotMessages = document.getElementById("chatbotMessages");
const faqBtns = document.querySelectorAll(".faq-btn");

if (chatbotTrigger && chatbotContainer) {
    chatbotTrigger.addEventListener("click", () => {
        chatbotContainer.style.display = chatbotContainer.style.display === "flex" ? "none" : "flex";
    });

    closeChatbot.addEventListener("click", () => {
        chatbotContainer.style.display = "none";
    });

    faqBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const question = btn.innerText;
            const answer = btn.getAttribute("data-answer");

            // Add user message
            const userBubble = document.createElement("div");
            userBubble.className = "chat-bubble user";
            userBubble.innerText = question;
            chatbotMessages.appendChild(userBubble);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

            // Show thinking
            const thinkingBubble = document.createElement("div");
            thinkingBubble.className = "chat-bubble bot";
            thinkingBubble.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Düşünüyor...';
            chatbotMessages.appendChild(thinkingBubble);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

            // Wait 1.5 seconds then show answer
            setTimeout(() => {
                thinkingBubble.innerHTML = answer;
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            }, 1500);
        });
    });
}

// 5. 3D Cube Mouse Interaction
const cubeContainer = document.querySelector('.cube-container');
const cube = document.querySelector('.cube');

if (cubeContainer && cube) {
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let currentRotation = { x: 15, y: 0 };
    let autoRotateSpeed = 0.2; // Dönüş hızı

    // JS tabanlı sürekli döndürme
    const autoRotate = () => {
        if (!isDragging) {
            currentRotation.y -= autoRotateSpeed; // Y ekseninde döndür
            cube.style.transform = `rotateX(${currentRotation.x}deg) rotateY(${currentRotation.y}deg)`;
        }
        requestAnimationFrame(autoRotate);
    };

    // Animasyonu başlat ve CSS animasyonunu iptal et
    cube.style.animation = 'none';
    cube.style.transition = 'none';
    autoRotate();

    const startDrag = (e) => {
        isDragging = true;
        previousMousePosition = { 
            x: e.pageX || (e.touches && e.touches[0].pageX), 
            y: e.pageY || (e.touches && e.touches[0].pageY) 
        };
    };

    const drag = (e) => {
        if (!isDragging) return;
        const currentX = e.pageX || (e.touches && e.touches[0].pageX);
        const currentY = e.pageY || (e.touches && e.touches[0].pageY);
        if (!currentX || !currentY) return;

        const deltaMove = {
            x: currentX - previousMousePosition.x,
            y: currentY - previousMousePosition.y
        };

        currentRotation.y += deltaMove.x * 0.4;
        currentRotation.x -= deltaMove.y * 0.4;

        cube.style.transform = `rotateX(${currentRotation.x}deg) rotateY(${currentRotation.y}deg)`;

        previousMousePosition = { x: currentX, y: currentY };
    };

    const endDrag = () => {
        isDragging = false;
    };

    cubeContainer.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);

    cubeContainer.addEventListener('touchstart', startDrag, {passive: true});
    document.addEventListener('touchmove', drag, {passive: true});
    document.addEventListener('touchend', endDrag);
}