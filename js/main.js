document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =========================================
       1. KAMUS BAHASA (EN & ID)
       Ubah teks terjemahan di sini
       ========================================= */
    const translations = {
        en: {
            nav_home: "Home",
            nav_about: "About",
            nav_skills: "Skills",
            nav_services: "Services",
            nav_contact: "Contact",

            hero_greeting: "I'm",
            hero_cv: "Download CV",
            hero_video: "Play Video",

            modal_title: "YouTube Video",

            about_years: "Years",
            about_heading: "Of working experience as an IT Network and Basic Security",
            about_desc: "Hello! I’m Chester William, currently working as a Technology Analyst at Caterpillar Indonesia, part of Trakindo Utama, supporting production operations at PT Freeport Indonesia in Tembagapura. My current role focuses on data flow analysis, network flow optimization, and MineGem controller maintenance support for the mining industry. As someone who likes technology in the field of Computer Networks and Network Security, I am highly dedicated and always eager to learn more about this technology.",
            about_point1: "Network Technical",
            about_point2: "Network Analyst",
            about_point3: "Basic Security Network",
            about_point4: "Basic Network Automation",

            stat_exp_title: "Network Technician",
            stat_exp_desc: "4 Years of Work Experience in the Field of Computer Networks.",
            stat_proj_title: "Projects Completed",
            stat_proj_desc: "Completed several field projects in the field of Computer Networks.",

            skill_title: "Skills & Experience",
            skill_desc: "I have several skills, especially in network engineering, network design, network automation, and network security, backed by 4 years of hands-on experience in computer networks.",
            skill_sub: "My Skills",

            tab_experience: "Experience",
            tab_education: "Education",
            exp1_date: "2025 - Now",
            edu1_title: "Bachelor of Computer Science (S.Kom)",
            edu2_title: "Vocational School - Computer Networking",

            service_title: "My Services",
            service_cta: "Hire Me",
            label_level: "Level:",
            level_medium: "Medium",
            level_basic: "Basic",

            srv1_title: "Network Design",
            srv1_desc: "Design and implementation of Computer Networks, using GNS3 simulation applications, Cisco Packet Tracer, etc.",
            srv2_title: "Network Technical",
            srv2_desc: "Carrying out implementation and installation, as well as troubleshooting computer networks.",
            srv3_title: "Network Automation",
            srv3_desc: "Create computer network settings based on needs, using Python automation and basic scripts.",
            srv4_title: "Network Security Analyst",
            srv4_desc: "Analyzing Computer Network Traffic, using Wireshark, Moloch, and Elastic Logstash Kibana (ELK) tools.",

            contact_title: "Let's Contact Me!",
            contact_cta: "Say Hello",
            contact_addr_label: "My Address:",
            contact_phone_label: "Call me:",
            contact_mail_label: "Mail me:",
            contact_follow_label: "Follow me:",
            contact_form_desc: "Please enter any message you wish to send, which will be automatically sent to: chesterwilliam02@gmail.com.",

            form_name: "Your Name",
            form_email: "Your Email",
            form_message: "Leave a message here",
            form_submit: "Send Message",

            footer_rights: "All rights reserved."
        },
        id: {
            nav_home: "Beranda",
            nav_about: "Tentang",
            nav_skills: "Keahlian",
            nav_services: "Layanan",
            nav_contact: "Kontak",

            hero_greeting: "Saya",
            hero_cv: "Unduh CV",
            hero_video: "Putar Video",

            modal_title: "Video YouTube",

            about_years: "Tahun",
            about_heading: "Pengalaman kerja di bidang Jaringan IT dan Keamanan Dasar",
            about_desc: "Halo! Saya Chester William, saat ini bekerja sebagai Technology Analyst di Caterpillar Indonesia, bagian dari Trakindo Utama, yang mendukung operasional produksi di PT Freeport Indonesia, Tembagapura. Peran saya berfokus pada analisis aliran data, optimasi jaringan, dan dukungan pemeliharaan kontroler MineGem untuk industri pertambangan. Sebagai seseorang yang menyukai teknologi Jaringan Komputer dan Keamanan Jaringan, saya sangat berdedikasi dan selalu ingin terus belajar.",
            about_point1: "Teknisi Jaringan",
            about_point2: "Analis Jaringan",
            about_point3: "Keamanan Jaringan Dasar",
            about_point4: "Otomasi Jaringan Dasar",

            stat_exp_title: "Teknisi Jaringan",
            stat_exp_desc: "4 Tahun pengalaman kerja di bidang Jaringan Komputer.",
            stat_proj_title: "Proyek Selesai",
            stat_proj_desc: "Menyelesaikan beberapa proyek lapangan di bidang Jaringan Komputer.",

            skill_title: "Keahlian & Pengalaman",
            skill_desc: "Saya memiliki berbagai keahlian, terutama di bidang rekayasa jaringan, desain jaringan, otomasi jaringan, dan keamanan jaringan, didukung pengalaman langsung selama 4 tahun di bidang jaringan komputer.",
            skill_sub: "Keahlian Saya",

            tab_experience: "Pengalaman",
            tab_education: "Pendidikan",
            exp1_date: "2025 - Sekarang",
            edu1_title: "Sarjana Ilmu Komputer (S.Kom)",
            edu2_title: "SMK - Teknik Komputer dan Jaringan",

            service_title: "Layanan Saya",
            service_cta: "Hubungi Saya",
            label_level: "Tingkat:",
            level_medium: "Menengah",
            level_basic: "Dasar",

            srv1_title: "Desain Jaringan",
            srv1_desc: "Merancang dan mengimplementasikan Jaringan Komputer menggunakan aplikasi simulasi GNS3, Cisco Packet Tracer, dan lainnya.",
            srv2_title: "Teknisi Jaringan",
            srv2_desc: "Melakukan implementasi, instalasi, serta troubleshooting pada jaringan komputer.",
            srv3_title: "Otomasi Jaringan",
            srv3_desc: "Membuat konfigurasi jaringan komputer sesuai kebutuhan menggunakan otomasi Python dan skrip dasar.",
            srv4_title: "Analis Keamanan Jaringan",
            srv4_desc: "Menganalisis lalu lintas Jaringan Komputer menggunakan Wireshark, Moloch, dan Elastic Logstash Kibana (ELK).",

            contact_title: "Mari Hubungi Saya!",
            contact_cta: "Sapa Saya",
            contact_addr_label: "Alamat Saya:",
            contact_phone_label: "Telepon:",
            contact_mail_label: "Email:",
            contact_follow_label: "Ikuti saya:",
            contact_form_desc: "Silakan masukkan pesan yang ingin dikirim, pesan akan otomatis diteruskan ke: chesterwilliam02@gmail.com.",

            form_name: "Nama Anda",
            form_email: "Email Anda",
            form_message: "Tulis pesan di sini",
            form_submit: "Kirim Pesan",

            footer_rights: "Hak cipta dilindungi."
        }
    };

    /* =========================================
       2. SPINNER LOADING
       ========================================= */
    const spinner = document.getElementById("spinner");
    const hideSpinner = () => {
        if (spinner) {
            spinner.classList.add("hidden");
        }
    };

    // Langsung sembunyikan saat DOM siap (tidak perlu menunggu gambar/maps)
    setTimeout(hideSpinner, 250);

    /* =========================================
       3. TAHUN OTOMATIS DI FOOTER
       ========================================= */
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* =========================================
       4. SWITCH TEMA (LIGHT / DARK MODE)
       Default: Light Mode
       ========================================= */
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const rootHtml = document.documentElement;

    const applyTheme = (theme) => {
        rootHtml.setAttribute("data-theme", theme);
        localStorage.setItem("portfolio_theme", theme);
        if (themeIcon) {
            themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
    };

    const savedTheme = localStorage.getItem("portfolio_theme") || "light";
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = rootHtml.getAttribute("data-theme");
            applyTheme(currentTheme === "dark" ? "light" : "dark");
        });
    }

    /* =========================================
       5. SWITCH BAHASA (EN / ID)
       Default: English (en)
       ========================================= */
    const langToggle = document.getElementById("langToggle");
    const langLabel = document.getElementById("langLabel");

    const applyLanguage = (lang) => {
        const dict = translations[lang] || translations.en;
        rootHtml.setAttribute("lang", lang);
        localStorage.setItem("portfolio_lang", lang);

        // Tombol menampilkan bahasa tujuan berikutnya
        if (langLabel) {
            langLabel.textContent = lang === "en" ? "ID" : "EN";
        }

        // Ganti teks elemen yang memiliki data-i18n
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        // Ganti placeholder input form
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (dict[key]) {
                el.setAttribute("placeholder", dict[key]);
            }
        });
    };

    const savedLang = localStorage.getItem("portfolio_lang") || "en";
    applyLanguage(savedLang);

    if (langToggle) {
        langToggle.addEventListener("click", () => {
            const currentLang = rootHtml.getAttribute("lang");
            applyLanguage(currentLang === "en" ? "id" : "en");
        });
    }

    /* =========================================
       6. MENU HAMBURGER (MOBILE)
       ========================================= */
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            const icon = hamburgerBtn.querySelector("i");
            if (icon) {
                icon.className = navMenu.classList.contains("open")
                    ? "fa-solid fa-xmark"
                    : "fa-solid fa-bars";
            }
        });

        // Tutup menu otomatis setelah link diklik
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                const icon = hamburgerBtn.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
        });
    }

    /* =========================================
       7. SCROLL SPY (INDIKATOR MENU AKTIF)
       ========================================= */
    const sections = document.querySelectorAll("section[id]");

    const updateActiveMenu = () => {
        const scrollPos = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    window.addEventListener("scroll", updateActiveMenu);
    updateActiveMenu();

    /* =========================================
       8. TYPING EFFECT (HERO)
       ========================================= */
    const typedOutput = document.getElementById("typedOutput");
    const roles = ["Network Engineer", "IT Infrastructure", "IT Mining"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const runTyping = () => {
        if (!typedOutput) return;
        const currentWord = roles[roleIndex];

        if (!isDeleting) {
            typedOutput.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(runTyping, 1600);
                return;
            }
        } else {
            typedOutput.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }
        setTimeout(runTyping, isDeleting ? 50 : 95);
    };
    runTyping();

    /* =========================================
       9. MODAL VIDEO YOUTUBE
       ========================================= */
    const openVideoBtn = document.getElementById("openVideoBtn");
    const closeVideoBtn = document.getElementById("closeVideoBtn");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const videoModal = document.getElementById("videoModal");
    const videoFrame = document.getElementById("videoFrame");

    const openModal = () => {
        if (!videoModal || !videoFrame || !openVideoBtn) return;
        const src = openVideoBtn.getAttribute("data-src");
        const separator = src.includes("?") ? "&" : "?";
        videoFrame.src = `${src}${separator}autoplay=1&modestbranding=1&rel=0`;
        videoModal.classList.add("open");
        videoModal.setAttribute("aria-hidden", "false");
    };

    const closeModal = () => {
        if (!videoModal || !videoFrame) return;
        videoModal.classList.remove("open");
        videoModal.setAttribute("aria-hidden", "true");
        videoFrame.src = ""; // Menghentikan pemutaran video
    };

    if (openVideoBtn) openVideoBtn.addEventListener("click", openModal);
    if (closeVideoBtn) closeVideoBtn.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoModal?.classList.contains("open")) {
            closeModal();
        }
    });

    /* =========================================
       10. TABS EXPERIENCE & EDUCATION
       ========================================= */
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-tab");

            tabBtns.forEach((b) => b.classList.remove("active"));
            tabPanels.forEach((p) => p.classList.remove("active"));

            btn.classList.add("active");
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add("active");
        });
    });

    /* =========================================
       11. ANIMASI SCROLL REVEAL, PROGRESS BAR & COUNTER
       ========================================= */
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => revealObserver.observe(el));

    // Progress Bar Skill
    const skillSection = document.getElementById("skill");
    const progressBars = document.querySelectorAll(".progress-bar");
    let skillsAnimated = false;

    if (skillSection && progressBars.length > 0) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !skillsAnimated) {
                    progressBars.forEach((bar) => {
                        const targetWidth = bar.getAttribute("data-width");
                        bar.style.width = targetWidth;
                    });
                    skillsAnimated = true;
                }
            });
        }, { threshold: 0.25 });

        skillObserver.observe(skillSection);
    }

    // Counter Up Angka Statistik
    const statNumbers = document.querySelectorAll(".stat-number");
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;
        let current = 0;
        const stepTime = 200;

        const timer = setInterval(() => {
            current += 1;
            el.textContent = current;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            }
        }, stepTime);
    };

    const aboutSection = document.getElementById("about");
    let counterAnimated = false;

    if (aboutSection && statNumbers.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !counterAnimated) {
                    statNumbers.forEach((num) => animateCounter(num));
                    counterAnimated = true;
                }
            });
        }, { threshold: 0.25 });

        counterObserver.observe(aboutSection);
    }

    /* =========================================
       12. TOMBOL BACK TO TOP
       ========================================= */
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});