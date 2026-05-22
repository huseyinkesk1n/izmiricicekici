/* ============================================
   İzmir İçi Çekici - Main JavaScript
   ============================================ */

// ⚠️ TELEFON NUMARANIZI BURAYA GİRİN (başında 90 ile, boşluksuz)
const PHONE_NUMBER = '905510326468';

// İzmir İlçeleri
const DISTRICTS = [
    'Aliağa', 'Balçova', 'Bayındır', 'Bayraklı', 'Bergama',
    'Beydağ', 'Bornova', 'Buca', 'Çeşme', 'Çiğli',
    'Dikili', 'Foça', 'Gaziemir', 'Güzelbahçe', 'Karabağlar',
    'Karaburun', 'Karşıyaka', 'Kemalpaşa', 'Kınık', 'Kiraz',
    'Konak', 'Menderes', 'Menemen', 'Narlıdere', 'Ödemiş',
    'Seferihisar', 'Selçuk', 'Tire', 'Torbalı', 'Urla'
];

// DOM Elements
const districtGrid = document.getElementById('districtGrid');
const searchInput = document.getElementById('searchInput');
const noResult = document.getElementById('noResult');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalDistrict = document.getElementById('modalDistrict');
const whatsappBtn = document.getElementById('whatsappBtn');
const callBtn = document.getElementById('callBtn');
const headerPhone = document.getElementById('headerPhone');

// Set phone links
headerPhone.href = `tel:+${PHONE_NUMBER}`;
callBtn.href = `tel:+${PHONE_NUMBER}`;

// Render Districts
function renderDistricts(filter = '') {
    const filtered = DISTRICTS.filter(d =>
        d.toLocaleLowerCase('tr').includes(filter.toLocaleLowerCase('tr'))
    );

    districtGrid.innerHTML = '';
    noResult.style.display = filtered.length === 0 ? 'block' : 'none';

    filtered.forEach((district, i) => {
        const card = document.createElement('div');
        card.className = 'district-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.style.animationDelay = `${i * 0.03}s`;
        card.innerHTML = `<span>${district}</span>`;

        card.addEventListener('click', () => openModal(district));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(district);
            }
        });

        districtGrid.appendChild(card);
    });
}

// Search
searchInput.addEventListener('input', (e) => {
    renderDistricts(e.target.value.trim());
});

// Modal
function openModal(district) {
    modalDistrict.textContent = `📍 ${district} / İzmir`;

    const message = encodeURIComponent(
        `Merhaba, ${district} ilçesinden çekici hizmeti talep ediyorum. Yardımcı olabilir misiniz?`
    );
    whatsappBtn.href = `https://wa.me/${PHONE_NUMBER}?text=${message}`;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Animate in
    requestAnimationFrame(() => {
        modalOverlay.querySelector('.modal').style.willChange = 'transform';
    });
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Touch feedback for district cards (mobile)
document.addEventListener('touchstart', (e) => {
    const card = e.target.closest('.district-card');
    if (card) card.style.transform = 'scale(0.96)';
}, { passive: true });

document.addEventListener('touchend', (e) => {
    const card = e.target.closest('.district-card');
    if (card) card.style.transform = '';
}, { passive: true });

// Header shadow on scroll
const header = document.querySelector('.header');
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            if (window.scrollY > 20) {
                header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
            } else {
                header.style.boxShadow = 'none';
            }
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// Floating CTA -> smooth scroll to districts
const floatingCta = document.getElementById('floatingCta');
floatingCta.addEventListener('click', () => {
    document.getElementById('districts').scrollIntoView({ behavior: 'smooth' });
});

// Init
renderDistricts();
