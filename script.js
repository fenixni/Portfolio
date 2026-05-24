// Mobile menu
const mobileBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');
if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => {
        if (nav.style.display === 'flex') nav.style.display = 'none';
        else {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '70px';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = '#1e1e2a';
            nav.style.padding = '20px';
            nav.style.gap = '16px';
            nav.style.zIndex = '1000';
            nav.style.borderBottom = '1px solid #3d3d4a';
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            nav.style.display = 'flex';
            nav.style.position = 'static';
            nav.style.flexDirection = 'row';
            nav.style.padding = '0';
            nav.style.backgroundColor = 'transparent';
            nav.style.borderBottom = 'none';
        } else if (nav.style.display !== 'flex') nav.style.display = 'none';
    });
}

// Projektdaten (ссылки на твои 10 сайтов)
const projectsData = [
    { name: "Tattoo Studio", desc: "Tattoo & Barber – moderne Landingpage", url: "https://tattoo-studio-chi.vercel.app/", img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400&h=160&fit=crop" },
    { name: "Café Berlin", desc: "Café-Website mit Speisekarte", url: "https://cafe-berlin-two.vercel.app/", img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=160&fit=crop" },
    { name: "Creative Agency", desc: "Agentur-Website mit Portfolio", url: "https://creative-agency-peach-pi.vercel.app/", img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=160&fit=crop" },
    { name: "Fitness Core", desc: "Fitnessstudio mit Kursen", url: "https://fitness-core-theta.vercel.app/", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=160&fit=crop" },
    { name: "Smash Burger", desc: "Burger-Bestellseite", url: "https://burger-smash-silk.vercel.app/", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=160&fit=crop" },
    { name: "Kanzlei Weber", desc: "Sneaker Store mit Filter", url: "https://solestyle-32wj.vercel.app/", img: "https://i.ibb.co/LD0qZf0d/11111111111111.jpg" },
    { name: "AutoWorld", desc: "Autohaus + Werkstatt", url: "https://verkauf-service.vercel.app/", img: "https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?w=400&h=160&fit=crop" },
    { name: "CleanMaster", desc: "Reinigungsservice", url: "https://cleanmaster-jade.vercel.app/", img: "https://images.pexels.com/photos/4107283/pexels-photo-4107283.jpeg?w=400&h=160&fit=crop" },
    { name: "Lena Lens", desc: "Fotografin – Galerie", url: "https://lena-len.vercel.app/", img: "https://i.ibb.co/wZ7RXnDq/Lena-Lens.avif" },
    { name: "SoleStyle ", desc: "Sneaker Store (Gradient)", url: "https://solestyles-nine.vercel.app/", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=160&fit=crop" }
];

const projectsGrid = document.getElementById('projectsGrid');
if (projectsGrid) {
    projectsGrid.innerHTML = projectsData.map(p => `
        <div class="project-card">
            <img class="project-img" src="${p.img}" alt="${p.name}" loading="lazy">
            <div class="project-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <a href="${p.url}" target="_blank" class="project-link">Live ansehen →</a>
            </div>
        </div>
    `).join('');
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        alert(`✅ Danke ${name}, deine Nachricht wurde gesendet. Ich melde mich in 24h.`);
        contactForm.reset();
    });
}