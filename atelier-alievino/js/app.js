document.addEventListener('DOMContentLoaded', () => {
    initMenu(); 
    loadSlider(); 
    loadParametres(); 
    loadProduits(); 
    loadActivites(); 
    loadRealisations(); 
    loadActualites(); 
    loadInfoBanner();
    initModal();
});

function initMenu() {
    const toggle = document.getElementById('menuToggle'); 
    const nav = document.querySelector('.nav-menu');
    if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('active'));
    
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            // On ignore les liens qui sont juste "#" (comme le bouton S'abonner)
            if (href === '#') {
                return; 
            }
            
            e.preventDefault(); 
            const target = document.querySelector(href);
            if (target) { 
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' }); 
                if(nav) nav.classList.remove('active'); 
            }
        });
    });
}
// --- SLIDER GALERIE ---
let currentSlide = 0; 
let slides = []; 
let galleryData = [];

async function loadSlider() {
    const slider = document.getElementById('slider'); 
    if (!slider) return;
    try {
        const res = await API.get('galerie.php'); 
        galleryData = res.data || [];
        
        if (galleryData.length === 0) { 
            slider.innerHTML = '<div class="slider-loading">Aucune image.</div>'; 
            return; 
        }
        
        slider.innerHTML = '';
        galleryData.forEach((item, i) => {
            const slide = document.createElement('div'); 
            slide.className = `slide ${i === 0 ? 'active' : ''}`;
            slide.style.backgroundImage = `url(${item.image_url})`; 
            slider.appendChild(slide);
        });
        
        slides = document.querySelectorAll('.slide');
        const dotsContainer = document.getElementById('sliderDots'); 
        dotsContainer.innerHTML = '';
        galleryData.forEach((_, i) => {
            const dot = document.createElement('span'); 
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i)); 
            dotsContainer.appendChild(dot);
        });
        
        updateCaption(0);
        document.getElementById('prevBtn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
        document.getElementById('nextBtn')?.addEventListener('click', () => goToSlide(currentSlide + 1));
        setInterval(() => goToSlide(currentSlide + 1), 5000);
    } catch (e) { 
        slider.innerHTML = `<div class="slider-loading">Erreur de chargement.</div>`; 
    }
}

function goToSlide(index) {
    if (slides.length === 0) return;
    slides[currentSlide]?.classList.remove('active'); 
    document.querySelectorAll('.dot')[currentSlide]?.classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide]?.classList.add('active'); 
    document.querySelectorAll('.dot')[currentSlide]?.classList.add('active');
    updateCaption(currentSlide);
}

function updateCaption(i) {
    const caption = document.getElementById('sliderCaption'); 
    const item = galleryData[i]; 
    if (!caption || !item) return;
    caption.innerHTML = `<h3>${item.titre}</h3><p style="font-weight:bold; margin-bottom:5px; color:var(--accent);">${item.sous_titre || ''}</p><p style="font-size:0.95rem; opacity:0.9;">${item.details || item.description || ''}</p>`;
}
// --- BANNIÈRE D'INFORMATION (DÉFILANTE) ---
async function loadInfoBanner() {
    const banner = document.getElementById('info-banner');
    const ticker = document.getElementById('infoTicker');
    if (!banner || !ticker) return;

    try {
        const res = await API.get('actualites.php');
        const list = res.data || [];
        
        if (list.length > 0) {
            // On prend la première actualité (la plus récente)
            const actu = list[0];
            
            // On affiche la bannière
            banner.style.display = 'block';
            
            // On insère le titre et le contenu pour le défilement
            ticker.innerHTML = `<span>${actu.titre} : ${actu.contenu}</span>`;
        }
    } catch (e) {
        console.error("Erreur de chargement de l'info", e);
    }
}
// --- PROPRIÉTAIRE ---
async function loadParametres() {
    try {
        const res = await API.get('parametres.php'); 
        const data = res.data;
        if (data) {
            // Chargement du Propriétaire
            const ownerName = document.getElementById('ownerName');
            const ownerText = document.getElementById('ownerText');
            const ownerImg = document.getElementById('ownerImg');
            
            if(ownerName) ownerName.textContent = data.nom_proprietaire || 'Propriétaire';
            if(ownerText) ownerText.textContent = data.texte_presentation || '';
            if(ownerImg && data.image_url) ownerImg.src = data.image_url;

            // Chargement de la Bannière Défilante
            const marqueeContainer = document.getElementById('marquee-container');
            const marqueeText = document.getElementById('marquee-text');
            
            if (marqueeContainer && marqueeText) {
                if (data.texte_defilant && data.texte_defilant.trim() !== '') {
                    // IMPORTANT : On remplace les sauts de ligne par des espaces pour que le texte défile bien
                    let textePropre = data.texte_defilant.replace(/(\r\n|\n|\r)/gm, " ");
                    
                    marqueeText.textContent = textePropre;
                    marqueeContainer.style.display = 'block';
                } else {
                    marqueeContainer.style.display = 'none';
                }
            }
        }
    } catch (e) { 
        console.error("Erreur parametres", e); 
    }
}
// --- PRODUITS ---
async function loadProduits() {
    const grid = document.getElementById('produitsGrid'); 
    if (!grid) return;
    try {
        const res = await API.get('produits.php'); 
        const list = res.data || [];
        grid.innerHTML = list.length ? list.map(p => `
            <div class="card">
                <img src="${p.image_url || 'https://via.placeholder.com/500'}" class="card-img" style="height:200px; object-fit:cover;">
                <div class="card-body">
                    <h3 class="card-title">${p.nom}</h3>
                    <p class="card-desc">${p.description || ''}</p>
                    <p class="card-price">${parseFloat(p.prix).toFixed(2)} €</p>
                    <button class="btn-primary" onclick="openQuestionModal(${p.id})">Poser une question</button>
                </div>
            </div>
        `).join('') : '<p>Aucun produit.</p>';
    } catch (e) { 
        grid.innerHTML = `<p>Erreur de chargement.</p>`; 
    }
}

// --- ACTIVITÉS ---
async function loadActivites() {
    const grid = document.getElementById('activitesGrid'); 
    if (!grid) return;
    try {
        const res = await API.get('activites.php'); 
        const list = res.data || [];
        
        if (list.length === 0) { 
            grid.innerHTML = '<p>Aucune activité.</p>'; 
            return; 
        }
        
        // On affiche uniquement le bouton avec le titre. 
        // Au clic, on redirige vers activite.html?id=...
        grid.innerHTML = list.map(a => `
            <div style="margin-bottom: 1rem;">
                <button class="btn-primary" style="width: 100%; text-align: left; display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 1.5rem; font-size: 1.1rem;" onclick="window.location.href='activite.html?id=${a.id}'">
                    <span>${a.titre}</span>
                    <span style="font-size: 1.2rem;">→</span>
                </button>
            </div>
        `).join('');
        
    } catch (e) { 
        grid.innerHTML = `<p>Erreur.</p>`; 
    }
}
// --- RÉALISATIONS ---
async function loadRealisations() {
    const grid = document.getElementById('realisationsGrid'); 
    if (!grid) return;
    try {
        const res = await API.get('realisations.php'); 
        const list = res.data || [];
        
        grid.innerHTML = list.length ? list.map(r => `
            <!-- La carte ne contient plus que l'image -->
            <div class="card" style="cursor: pointer; overflow: hidden;" onclick="window.location.href='realisation.html?id=${r.id}'">
                <img src="${r.photo_principale}" class="card-img" style="height: 250px; object-fit: cover; transition: transform 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            </div>
        `).join('') : '<p>Aucune réalisation.</p>';
        
    } catch (e) { 
        grid.innerHTML = `<p>Erreur de chargement.</p>`; 
    }
}
window.openRealisationModal = function(id) {
    const realisation = window.realisationsData.find(r => r.id === id);
    if (!realisation) return;
    let modal = document.getElementById('realisationModal');
    if (!modal) {
        modal = document.createElement('div'); 
        modal.id = 'realisationModal'; 
        modal.className = 'modal'; 
        document.body.appendChild(modal);
    }
    let photosHtml = '';
    if (realisation.photos && realisation.photos.length > 0) {
        photosHtml = realisation.photos.map(url => `<img src="${url}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 10px;">`).join('');
    } else { 
        photosHtml = '<p>Aucune photo supplémentaire.</p>'; 
    }
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px; max-height: 90vh; overflow-y: auto;">
            <span class="modal-close" onclick="document.getElementById('realisationModal').classList.remove('active')">&times;</span>
            <h3 style="color: var(--primary); margin-bottom: 1rem;">${realisation.titre}</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px;">${photosHtml}</div>
        </div>
    `;
    modal.classList.add('active');
};

// --- ACTUALITÉS ---
async function loadActualites() {
    const grid = document.getElementById('actualitesGrid'); 
    if (!grid) return;
    try {
        const res = await API.get('actualites.php'); 
        const list = res.data || [];
        
        grid.innerHTML = list.length ? list.map(a => `
            <div class="card">
                <div class="card-body">
                    <h3 class="card-title">${a.titre}</h3>
                    <p class="card-desc">${a.contenu || ''}</p>
                    <p style="color:var(--gray);font-size:0.85rem; margin-top:1rem;">📅 ${a.date_publication || ''}</p>
                </div>
            </div>
        `).join('') : '<p>Aucune actualité pour le moment.</p>';
        
    } catch (e) { 
        grid.innerHTML = `<p>Erreur de chargement.</p>`; 
    }
}
// --- MODAL QUESTION ---
function initModal() {
    const modal = document.getElementById('questionModal'); 
    const close = document.querySelector('.modal-close');
    close?.addEventListener('click', () => modal.classList.remove('active'));
    modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
    document.getElementById('questionForm')?.addEventListener('submit', async e => {
        e.preventDefault(); 
        const textarea = e.target.querySelector('textarea'); 
        const produitId = document.getElementById('questionProduitId').value;
        try {
            await API.post('questions.php', { id_produit: parseInt(produitId) || 0, question: textarea.value });
            alert('✅ Question envoyée !'); 
            e.target.reset(); 
            modal.classList.remove('active');
        } catch (err) { alert('❌ Erreur: ' + err.message); }
    });
}
window.openQuestionModal = function(produitId) { 
    document.getElementById('questionProduitId').value = produitId; 
    document.getElementById('questionModal').classList.add('active'); 
};
// --- ABONNEMENT À LA NEWSLETTER ---
async function sAbonner(e) {
    e.preventDefault();
    const email = document.getElementById('emailAbonnement').value;
    const msg = document.getElementById('msgAbonnement');
    
    try {
        const res = await API.post('abonnes.php', { email: email });
        msg.style.display = 'block';
        msg.style.color = '#060'; // Vert
        msg.textContent = '✅ Merci ! Vous êtes bien abonné à nos actualités.';
        document.getElementById('emailAbonnement').value = '';
    } catch (err) {
        msg.style.display = 'block';
        msg.style.color = '#c00'; // Rouge
        msg.textContent = '❌ ' + err.message;
    }
}
// ========== GESTION DE L'ABONNEMENT ==========
window.openAbonnementModal = function(e) {
    if (e) e.preventDefault();
    const m = document.getElementById('abonnementModal');
    if (!m) return;
    m.classList.add('active');
    document.getElementById('aboStep1').style.display = 'block';
    document.getElementById('aboStep2').style.display = 'none';
};

window.closeAbonnement = function() {
    document.getElementById('abonnementModal').classList.remove('active');
};

window.demanderAbonnement = async function(e) {
    e.preventDefault();
    const tel = document.getElementById('telAbonnement').value.trim();
    const nom = document.getElementById('nomAbonnement').value.trim();
    const msg = document.getElementById('msgAbo1');
    msg.style.display = 'none';

    try {
        const res = await API.post('abonnes.php', { telephone: tel, nom });
        // res.data contient { code, wa_link, message }
        document.getElementById('waLien').href = res.data.wa_link;
        document.getElementById('telConfirme').value = tel;
        document.getElementById('aboStep1').style.display = 'none';
        document.getElementById('aboStep2').style.display = 'block';
        msg.style.display = 'none';
    } catch (err) {
        msg.style.display = 'block';
        msg.style.color = '#c00';
        msg.textContent = '❌ ' + err.message;
    }
};

window.confirmerAbonnement = async function(e) {
    e.preventDefault();
    const tel = document.getElementById('telConfirme').value;
    const code = document.getElementById('codeConfirme').value.trim();
    const msg = document.getElementById('msgAbo2');

    try {
        await API.put('abonnes.php', { telephone: tel, code });
        msg.style.display = 'block';
        msg.style.color = '#060';
        msg.textContent = '✅ Abonnement confirmé ! Vous recevrez nos actualités.';
        setTimeout(() => closeAbonnement(), 2500);
    } catch (err) {
        msg.style.display = 'block';
        msg.style.color = '#c00';
        msg.textContent = '❌ ' + err.message;
    }
};
window.sAbonner = async function(e) {
    e.preventDefault();
    const emailInput = document.getElementById('emailAbonnement');
    const msg = document.getElementById('msgAbonnement');
    
    if (!emailInput || !msg) return;

    const email = emailInput.value;
    
    try {
        await API.post('abonnes.php', { email: email });
        msg.style.display = 'block';
        msg.style.color = '#060'; // Vert
        msg.textContent = '✅ Merci ! Vous êtes bien abonné.';
        emailInput.value = ''; // Vider le champ
        
        // Fermer le modal après 2 secondes
        setTimeout(() => {
            const modal = document.getElementById('abonnementModal');
            if(modal) modal.classList.remove('active');
            msg.style.display = 'none';
        }, 2000);
        
    } catch (err) {
        msg.style.display = 'block';
        msg.style.color = '#c00'; // Rouge
        msg.textContent = '❌ ' + err.message;
    }
};