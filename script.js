const projects = [
    {
        title: "Sistem Informasi Mahasiswa",
        image: "SIMAHA.jpeg",
        category: "UI/UX",   
        view: "phone",      
        icon: "bi-phone",
        desc: "Pengembangan tampilan aplikasi mobile Android menggunakan Flutter, berisi dashboard, input data, dan daftar data mahasiswa.",
        tools: ["Flutter", "Mobile App Development"],
        link: "#"
    },
    {
        title: "Personal Portfolio Website",
        image: "portofolio.jpeg",
        category: "Web",   
        view: "phone",      
        icon: "bi-person-badge",
        desc: "Website pribadi untuk memperkenalkan profil diri, pendidikan, keterampilan, dan hasil proyek.",
        tools: ["WordPress"],
        link: "https://dealeonita.wordpress.com/beranda/"
    },
    {
        title: "System Architecture Design",
        image: "system.jpeg",
        category: "Grafis",   
        view: "wide",      
        icon: "bi-diagram-3",
        desc: "Perancangan arsitektur sistem 2-tier yang menggambarkan hubungan antara aplikasi klien dan database server.",
        tools: ["Photoshop"],
        link: "#"
    },
    {
        title: "UMKM Dimsum Website",
        image: "webdimsum.jpeg",
        category: "Web",   
        view: "phone",      
        icon: "bi-shop",
        desc: "Website promosi untuk UMKM Nyamm Dimsum agar pelanggan mudah mengenal dan menemukan menu favoritnya.",
        tools: ["Google Sites"],
        link: "https://sites.google.com/view/nyamdimsum/home"
    },
    {
        title: "Perpustakaan Digital Website",
        image: "perpus-digital.jpeg",
        category: "Web",   
        view: "phone",     
        icon: "bi-book",
        desc: "Website perpustakaan digital kampus dengan halaman profil, katalog, pendaftaran anggota, dan dokumentasi kegiatan.",
        tools: ["HTML", "CSS"],
        link: "https://deaayuleonita.github.io/perpustakaan/"
    },
];


/*  TAMPILKAN KARTU PROYEK  */
const projectList = document.getElementById("projectList");

function thumbHTML(p) {
    return `
        <i class="bi ${p.icon}" aria-hidden="true"></i>
        <img src="${p.image}" alt="Tampilan ${p.title}" onerror="this.remove()">`;
}

function renderProjects() {
    projectList.innerHTML = projects.map((p, i) => `
        <div class="col-md-6 col-lg-4 project-item reveal" data-category="${p.category}">
            <div class="project-card" data-index="${i}" tabindex="0" role="button" aria-label="Lihat detail ${p.title}">
                <div class="project-thumb thumb-${p.view}">${thumbHTML(p)}</div>
                <div class="project-body">
                    <span class="tag tag-category mb-2">${p.category}</span>
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <div class="project-tools">
                        ${p.tools.map(t => `<span class="tag">${t}</span>`).join("")}
                    </div>
                    <span class="project-more">Lihat detail <i class="bi bi-arrow-right"></i></span>
                </div>
            </div>
        </div>
    `).join("");

    observeReveal();
}

/* FILTER PROYEK  */
document.getElementById("filters").addEventListener("click", function (event) {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-item").forEach(item => {
        const cocok = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hide", !cocok);
    });
});

/* MODAL DETAIL PROYEK  */
const modalEl = document.getElementById("projectModal");
const modal   = new bootstrap.Modal(modalEl);

function openProject(card) {
    const p = projects[card.dataset.index];
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent  = p.desc;

    const thumb = document.getElementById("modalThumb");
    thumb.className = `thumb-${p.view}`;
    thumb.innerHTML = thumbHTML(p);

    document.getElementById("modalTools").innerHTML =
        p.tools.map(t => `<span class="tag">${t}</span>`).join("");

    const linkBtn = document.getElementById("modalLink");
    linkBtn.href = p.link;
    linkBtn.classList.toggle("d-none", p.link === "#");

    modal.show();
}

projectList.addEventListener("click", function (event) {
    const card = event.target.closest(".project-card");
    if (card) openProject(card);
});

projectList.addEventListener("keydown", function (event) {
    const card = event.target.closest(".project-card");
    if (card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openProject(card);
    }
});

/* EFEK MENGETIK DI HERO  */
const roles = ["Web Developer", "Mahasiswa Sistem Informasi", "Web Enthusiast", "Mahasiswa Kreatif"];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
    if (!typedEl) return;  
    const current = roles[roleIndex];
    typedEl.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (!deleting) {
        deleting = true;
        setTimeout(typeEffect, 1400);
    } else if (charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 300);
    }
}
typeEffect();

/* ANIMASI SAAT SCROLL  */
function animateCount(el) {
    const target = +el.dataset.target;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
        n += step;
        if (n >= target) { n = target; clearInterval(timer); }
        el.textContent = n;
    }, 40);
}

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("show");

        el.querySelectorAll(".progress-bar").forEach(bar => bar.style.width = bar.dataset.width + "%");
        el.querySelectorAll(".count").forEach(animateCount);

        revealObserver.unobserve(el);
    });
}, { threshold: 0.15 });

function observeReveal() {
    document.querySelectorAll(".reveal:not(.show)").forEach(el => revealObserver.observe(el));
}

/* NAVBAR, TOMBOL KE ATAS, TUTUP MENU  */
const navbar = document.getElementById("navbar");
const toTop  = document.getElementById("toTop");

window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    toTop.classList.toggle("show", window.scrollY > 400);
});

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
        const menu = document.getElementById("navMenu");   // diperbaiki: sebelumnya "menu"
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

 /* VALIDASI FORM KONTAK  */
const form   = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

const FORM_URL = "https://formsubmit.co/ajax/deaayuleonita@gmail.com";

function showStatus(type, text) {
    status.innerHTML = `<div class="alert alert-${type} mb-0">${text}</div>`;
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();   

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;   
    showStatus("info", "Mengirim pesan...");

    try {
        const response = await fetch(FORM_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                message: document.getElementById("message").value,
                _subject: "Pesan baru dari website portofolio"
            })
        });
        const result = await response.json();
        if (!response.ok || String(result.success) !== "true") throw new Error(result.message);

        showStatus("success", "Terima kasih, pesanmu sudah terkirim! 💌");
        form.reset();
        form.classList.remove("was-validated");
    } catch (error) {
        showStatus("danger", "Maaf, pesan gagal terkirim. Coba lagi atau kirim langsung ke deaayuleonita@gmail.com.");
    } finally {
        button.disabled = false;
    }
});

/* TAHUN OTOMATIS DI FOOTER  */
document.getElementById("year").textContent = new Date().getFullYear();

/*  MULAI  */
renderProjects();
observeReveal();