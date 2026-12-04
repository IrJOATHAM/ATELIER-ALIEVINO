// ==========================================
// DASHBOARD - Connecté à l'API PHP
// ==========================================

const ROLE_NAMES = {
    admin: 'Administrateur',
    direction_technique: 'Direction Technique',
    commercial: 'Service Commercial',
    visiteur: 'Visiteur'
};

const MENUS = {
    admin: [
        { id:'stats', label:'📊 Statistiques' },
        { id:'galerie', label:'🖼️ Gestion Galerie' },
        { id:'produits', label:'📦 Gestion Produits' },
        { id:'stock', label:'📊 Mouvements Stock' },
        { id:'activites', label:'🌟 Gestion Activités' },
        { id:'realisations', label:'📸 Gestion Réalisations' },
        { id:'informations', label:'📰 Information' },
        { id:'questions', label:'💬 Questions' },
        { id:'abonnes', label:'📧 Abonnés' }, // <-- NOUVEAU
        { id:'parametres', label:'⚙️ Paramètres' },
        { id:'historique', label:'📜 Historique' },
        { id:'utilisateurs', label:'👥 Utilisateurs' }
    ],
    direction_technique: [
        { id:'stats', label:'📊 Vue d\'ensemble' },
        { id:'questions', label:'💬 Questions Techniques' },
        { id:'galerie', label:'🖼️ Galerie' },
        { id:'produits', label:'📦 Produits' }
    ],
    commercial: [
        { id:'stats', label:'📊 Statistiques' },
        { id:'stock', label:'📊 Gestion Stock' },
        { id:'produits', label:'📦 Produits' },
        { id:'informations', label:'📰 Information' }
    ],
    visiteur: [
        { id:'stats', label:'🏠 Accueil' },
        { id:'galerie', label:'🖼️ Galerie' },
        { id:'produits', label:'📦 Produits' },
        { id:'questions', label:'💬 Mes questions' }
    ]
};

let user = null;
let cache = { galerie: [], produits: [], stock: [], realisations: [], questions: [],
              actualites: [], utilisateurs: [], historique: [], activites: [], abonnes: [] };

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await API.get('auth.php?action=me');
        user = res.user;
    } catch {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('userName').textContent = user.nom;
    document.getElementById('userRole').textContent = ROLE_NAMES[user.role];
    renderMenu();
    const menus = MENUS[user.role] || [];
    if (menus.length) navigateTo(menus[0].id);
});

function renderMenu() {
    const nav = document.getElementById('sidebarNav');
    const menus = MENUS[user.role] || [];
    nav.innerHTML = menus.map((m, i) => `
        <a class="nav-item ${i === 0 ? 'active' : ''}" data-page="${m.id}" onclick="navigateTo('${m.id}', this)">
            <span>${m.label}</span>
        </a>
    `).join('');
}

async function navigateTo(pageId, el = null) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    (el || document.querySelector(`[data-page="${pageId}"]`))?.classList.add('active');

    const titles = {
        stats:'Tableau de Bord', galerie:'Gestion de la Galerie', produits:'Gestion des Produits',
        stock:'Mouvements de Stock', realisations:'Gestion des Réalisations', questions:'Questions & Réponses',
        historique:'Historique du Site', utilisateurs:'Utilisateurs', 
        informations:'Gestion des Informations',
        activites:'Gestion des Activités',
        abonnes:'Liste des Abonnés',
        parametres:'Paramètres de l\'application' 
    };
    
    document.getElementById('pageTitle').textContent = titles[pageId] || 'Dashboard';

    const content = document.getElementById('contentArea');
    content.innerHTML = '<p>Chargement...</p>';

    try {
        switch(pageId) {
            case 'stats': return content.innerHTML = await renderStats();
            case 'galerie': return content.innerHTML = await renderGalerie();
            case 'produits': return content.innerHTML = await renderProduits();
            case 'stock': return content.innerHTML = await renderStock();
            case 'realisations': return content.innerHTML = await renderRealisations(); 
            case 'questions': return content.innerHTML = await renderQuestions();
            case 'activites': return content.innerHTML = await renderActivites(); 
            case 'informations': return content.innerHTML = await renderInformations(); 
            case 'abonnes': return content.innerHTML = await renderAbonnes();
            case 'parametres': return content.innerHTML = await renderParametres();
            case 'historique': return content.innerHTML = await renderHistorique();
            case 'utilisateurs': return content.innerHTML = await renderUtilisateurs();
            default: return content.innerHTML = '<p>Page introuvable</p>';
        }
    } catch (e) {
        content.innerHTML = `<div class="alert" style="background:#fee;color:#c00;padding:1rem;border-radius:8px">
            ❌ ${e.message}
        </div>`;
    }
}

// ========== STATISTIQUES ==========
async function renderStats() {
    const [g, p, r, q] = await Promise.all([
        API.get('galerie.php').catch(() => ({ data: [] })),
        API.get('produits.php').catch(() => ({ data: [] })),
        API.get('realisations.php').catch(() => ({ data: [] })),
        API.get('questions.php').catch(() => ({ data: [] }))
    ]);

    const stats = {
        galerie: g.data ? g.data.length : 0,
        produits: p.data ? p.data.length : 0,
        realisations: r.data ? r.data.length : 0,
        questions: q.data ? q.data.length : 0,
        stock_alertes: p.data ? p.data.filter(x => x.stock < 5).length : 0
    };

    return `
        <div class="stats-grid">
            <div class="stat-card"><h3>Galerie</h3><div class="value">${stats.galerie}</div></div>
            <div class="stat-card"><h3>Produits</h3><div class="value">${stats.produits}</div></div>
            <div class="stat-card"><h3>Réalisations</h3><div class="value">${stats.realisations}</div></div>
            <div class="stat-card"><h3>Questions</h3><div class="value">${stats.questions}</div></div>
            <div class="stat-card" style="border-left-color:#dc3545"><h3>Alertes Stock</h3>
                <div class="value">${stats.stock_alertes}</div></div>
        </div>
        <div class="form-card">
            <h2>Bienvenue ${user.nom} 👋</h2>
            <p style="color:#666;line-height:1.8">
                Vous êtes connecté en tant que <strong>${ROLE_NAMES[user.role]}</strong>.
            </p>
        </div>
    `;
}

// ========== GALERIE ==========
async function renderGalerie() {
    const res = await API.get('galerie.php');
    cache.galerie = res.data || [];
    const canEdit = user.role === 'admin';

    return `
        ${canEdit ? `
        <div class="form-card">
            <h2>➕ Ajouter une image à la galerie</h2>
            <form onsubmit="addGalerie(event)">
                <div class="form-row">
                    <div class="form-group"><label>Titre Principal *</label>
                        <input type="text" name="titre" required placeholder="Ex: Vase Artisanal"></div>
                    <div class="form-group"><label>Sous-titre</label>
                        <input type="text" name="sous_titre" placeholder="Ex: Fait main en céramique"></div>
                    <div class="form-group"><label>Ordre d'affichage</label>
                        <input type="number" name="ordre_affichage" value="0"></div>
                </div>
                <div class="form-group"><label>Description Courte</label>
                    <textarea name="description" rows="2" placeholder="Description pour la carte..."></textarea></div>
                <div class="form-group"><label>Détails Généraux</label>
                    <textarea name="details" rows="3" placeholder="Détails complets, dimensions, matériaux..."></textarea></div>
                <div class="form-group"><label>Image *</label>
                    <input type="file" accept="image/*" name="image" required></div>
                <button type="submit" class="btn btn-primary">Ajouter à la Galerie</button>
            </form>
        </div>` : ''}
        <div class="data-table">
            <table>
                <thead><tr><th>Image</th><th>Titre / Sous-titre</th><th>Description</th>
                ${canEdit ? '<th>Actions</th>' : ''}</tr></thead>
                <tbody>
                    ${cache.galerie.map(g => `
                        <tr>
                            <td><img src="${g.image_url}" style="width:80px;height:80px;object-fit:cover;border-radius:8px"></td>
                            <td><strong>${g.titre}</strong><br><small style="color:#666">${g.sous_titre || ''}</small></td>
                            <td>${g.description || '-'}</td>
                            ${canEdit ? `<td>
                                <button class="btn btn-primary btn-sm" onclick="editGalerie(${g.id})">✏️</button>
                                <button class="btn btn-danger btn-sm" onclick="deleteGalerie(${g.id})">🗑️</button>
                            </td>` : ''}
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addGalerie(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    const titre = form.querySelector('[name="titre"]').value;
    const sousTitre = form.querySelector('[name="sous_titre"]').value;
    const url = `galerie.php?titre=${encodeURIComponent(titre)}&sous_titre=${encodeURIComponent(sousTitre)}`;
    try {
        await API.upload(url, fd);
        alert('✅ Image ajoutée avec succès !');
        navigateTo('galerie');
    } catch (err) { alert('❌ ' + err.message); }
}

async function editGalerie(id) {
    const g = cache.galerie.find(x => x.id === id);
    const titre = prompt("Modifier le titre :", g.titre); if (titre === null) return;
    const sous_titre = prompt("Modifier le sous-titre :", g.sous_titre || ''); if (sous_titre === null) return;
    const description = prompt("Modifier la description :", g.description || ''); if (description === null) return;
    const details = prompt("Modifier les détails :", g.details || ''); if (details === null) return;
    try {
        await API.put('galerie.php', { id, titre, sous_titre, description, details });
        alert('✅ Modifié avec succès');
        navigateTo('galerie');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteGalerie(id) {
    if (!confirm('Supprimer cette image ?')) return;
    try {
        await API.delete(`galerie.php?id=${id}`);
        navigateTo('galerie');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== PRODUITS ==========
async function renderProduits() {
    const res = await API.get('produits.php');
    cache.produits = res.data || [];
    const canEdit = ['admin','commercial'].includes(user.role);

    return `
        ${canEdit ? `
        <div class="form-card">
            <h2>➕ Ajouter un produit</h2>
            <form onsubmit="addProduit(event)">
                <div class="form-row">
                    <div class="form-group"><label>Nom *</label>
                        <input type="text" name="nom" required></div>
                    <div class="form-group"><label>Catégorie</label>
                        <input type="text" name="categorie"></div>
                    <div class="form-group"><label>Prix (€) *</label>
                        <input type="number" step="0.01" name="prix" required></div>
                    <div class="form-group"><label>Stock initial</label>
                        <input type="number" name="stock" value="0"></div>
                </div>
                <div class="form-group"><label>Description</label>
                    <textarea name="description" rows="2"></textarea></div>
                <div class="form-group"><label>Image</label>
                    <input type="file" accept="image/*" name="image"></div>
                <button type="submit" class="btn btn-primary">Ajouter</button>
            </form>
        </div>` : ''}
        <div class="data-table">
            <table>
                <thead><tr><th>Image</th><th>Nom</th><th>Prix</th><th>Stock</th>
                ${canEdit ? '<th>Actions</th>' : ''}</tr></thead>
                <tbody>
                    ${cache.produits.map(p => `
                        <tr>
                            <td>${p.image_url ? `<img src="${p.image_url}" style="width:50px;height:50px;object-fit:cover;border-radius:6px">` : '-'}</td>
                            <td><strong>${p.nom}</strong></td>
                            <td>${parseFloat(p.prix).toFixed(2)} €</td>
                            <td><span class="badge ${p.stock > 10 ? 'success' : p.stock > 0 ? 'warning' : 'danger'}">${p.stock}</span></td>
                            ${canEdit ? `<td>
                                <button class="btn btn-primary btn-sm" onclick="editProduit(${p.id})">✏️</button>
                                <button class="btn btn-danger btn-sm" onclick="deleteProduit(${p.id})">🗑️</button>
                            </td>` : ''}
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addProduit(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    const nom = form.querySelector('[name="nom"]').value;
    const prix = form.querySelector('[name="prix"]').value;
    const url = `produits.php?nom=${encodeURIComponent(nom)}&prix=${prix}`;
    try {
        await API.upload(url, fd);
        alert('✅ Produit ajouté avec succès !');
        navigateTo('produits');
    } catch (err) { alert('❌ ' + err.message); }
}

async function editProduit(id) {
    const p = cache.produits.find(x => x.id === id);
    const nom = prompt("Modifier le nom :", p.nom); if (nom === null) return;
    const prix = prompt("Modifier le prix :", p.prix); if (prix === null) return;
    const stock = prompt("Modifier le stock :", p.stock); if (stock === null) return;
    const cat = prompt("Modifier la catégorie :", p.categorie || ''); if (cat === null) return;
    const desc = prompt("Modifier la description :", p.description || ''); if (desc === null) return;
    try {
        await API.put('produits.php', { id, nom, prix, stock, categorie: cat, description: desc });
        alert('✅ Modifié avec succès');
        navigateTo('produits');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteProduit(id) {
    if (!confirm('Supprimer ce produit ?')) return;
    try {
        await API.delete(`produits.php?id=${id}`);
        navigateTo('produits');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== STOCK ==========
async function renderStock() {
    const [stockRes, prodRes] = await Promise.all([
        API.get('stock.php'), API.get('produits.php')
    ]);
    cache.stock = stockRes.data || [];
    cache.produits = prodRes.data || [];
    const canEdit = ['admin','commercial'].includes(user.role);

    return `
        ${canEdit ? `
        <div class="form-card">
            <h2>📊 Nouveau mouvement</h2>
            <form onsubmit="addMouvement(event)">
                <div class="form-row">
                    <div class="form-group"><label>Produit</label>
                        <select name="id_produit" required>
                            ${cache.produits.map(p => `<option value="${p.id}">${p.nom} (stock: ${p.stock})</option>`).join('')}
                        </select></div>
                    <div class="form-group"><label>Type</label>
                        <select name="type_mouvement" required>
                            <option value="entree">📥 Entrée</option>
                            <option value="sortie">📤 Sortie</option>
                        </select></div>
                    <div class="form-group"><label>Quantité</label>
                        <input type="number" name="quantite" required min="1"></div>
                    <div class="form-group"><label>Motif</label>
                        <input type="text" name="motif"></div>
                </div>
                <button type="submit" class="btn btn-primary">Enregistrer</button>
            </form>
        </div>` : ''}
        <div class="data-table">
            <table>
                <thead><tr><th>Produit</th><th>Type</th><th>Qté</th><th>Motif</th><th>Date</th></tr></thead>
                <tbody>
                    ${cache.stock.map(s => `
                        <tr>
                            <td>${s.produit_nom}</td>
                            <td><span class="badge ${s.type_mouvement === 'entree' ? 'success' : 'warning'}">
                                ${s.type_mouvement === 'entree' ? '📥 Entrée' : '📤 Sortie'}
                            </span></td>
                            <td><strong>${s.quantite}</strong></td>
                            <td>${s.motif || '-'}</td>
                            <td>${s.date_mouvement}</td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addMouvement(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
        await API.post('stock.php', {
            id_produit: parseInt(d.id_produit),
            type_mouvement: d.type_mouvement,
            quantite: parseInt(d.quantite),
            motif: d.motif,
        });
        alert('✅ Mouvement enregistré');
        navigateTo('stock');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== RÉALISATIONS ==========
async function renderRealisations() {
    const res = await API.get('realisations.php'); cache.realisations = res.data || []; 
    const canEdit = user.role === 'admin';
    
    return `
        ${canEdit ? `
        <div class="form-card">
            <h2>📸 Ajouter une réalisation</h2>
            <form onsubmit="addRealisation(event)" enctype="multipart/form-data">
                <div class="form-group"><label>Titre du projet *</label><input type="text" name="titre" required></div>
                <div class="form-group"><label>Description</label><textarea name="description" rows="2"></textarea></div>
                <div class="form-group"><label>Photo Principale (qui s'affiche) *</label><input type="file" name="photo_principale" accept="image/*" required></div>
                <div class="form-group"><label>Photos du groupe (sélectionnez plusieurs photos)</label><input type="file" name="photos_groupe[]" accept="image/*" multiple></div>
                <button type="submit" class="btn btn-primary">Ajouter la réalisation</button>
            </form>
        </div>` : ''}
        <div class="data-table">
            <table>
                <thead><tr><th>Photo Principale</th><th>Titre</th><th>Photos Groupe</th>${canEdit ? '<th>Actions</th>' : ''}</tr></thead>
                <tbody>
                    ${cache.realisations.map(r => `
                        <tr>
                            <td>
                                <a href="realisation.html?id=${r.id}" target="_blank">
                                    <img src="${r.photo_principale}" style="width:80px;height:80px;object-fit:cover;border-radius:8px; cursor:pointer;" title="Cliquez pour voir les détails">
                                </a>
                            </td>
                            <td><strong>${r.titre}</strong></td>
                            <td>${r.photos ? r.photos.length : 0} photo(s)</td>
                            ${canEdit ? `<td>
                                <button class="btn btn-primary btn-sm" onclick="editRealisation(${r.id})">✏️</button>
                                <button class="btn btn-danger btn-sm" onclick="deleteRealisation(${r.id})">🗑️</button>
                            </td>` : ''}
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addRealisation(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    const titre = form.querySelector('[name="titre"]').value;
    const description = form.querySelector('[name="description"]').value;
    const url = `realisations.php?titre=${encodeURIComponent(titre)}&description=${encodeURIComponent(description)}`;
    try {
        await API.upload(url, fd);
        alert('✅ Réalisation ajoutée !');
        navigateTo('realisations');
    } catch (err) { alert('❌ ' + err.message); }
}

async function editRealisation(id) {
    const r = cache.realisations.find(x => x.id === id);
    const titre = prompt("Modifier le titre :", r.titre); if (titre === null) return;
    const desc = prompt("Modifier la description :", r.description || ''); if (desc === null) return;
    try {
        await API.put('realisations.php', { id, titre, description: desc });
        alert('✅ Modifié avec succès');
        navigateTo('realisations');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteRealisation(id) {
    if (!confirm('Supprimer ?')) return;
    try {
        await API.delete(`realisations.php?id=${id}`);
        navigateTo('realisations');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== INFORMATIONS (Sous-menu Actualités) ==========
async function renderInformations() {
    const res = await API.get('actualites.php');
    cache.actualites = res.data || [];
    const canEdit = ['admin', 'commercial'].includes(user.role);

    return `
        <div class="form-card" style="margin-bottom: 2rem;">
            <h2>📰 Sous-menu : Gestion des Actualités</h2>
            <p style="color:#666; margin-bottom:1rem;">Ces actualités s'afficheront dans la section "Information" de la page d'accueil.</p>
            
            ${canEdit ? `
            <form onsubmit="addActualite(event)" style="border-top: 1px solid #eee; padding-top: 1.5rem; margin-top: 1.5rem;">
                <div class="form-group"><label>Titre de l'actualité *</label>
                    <input type="text" name="titre" required placeholder="Ex: Nouvelle Collection 2024"></div>
                <div class="form-group"><label>Contenu *</label>
                    <textarea name="contenu" rows="4" required placeholder="Décrivez l'actualité..."></textarea></div>
                <button type="submit" class="btn btn-primary">Publier l'actualité</button>
            </form>` : ''}
        </div>
        
        <div class="data-table">
            <table>
                <thead><tr><th>Titre</th><th>Contenu</th><th>Date</th><th>Action</th></tr></thead>
                <tbody>
                    ${cache.actualites.map(a => `
                        <tr>
                            <td><strong>${a.titre}</strong></td>
                            <td>${(a.contenu||'').substring(0,60)}...</td>
                            <td>${a.date_publication}</td>
                            <td>
                                ${canEdit ? `<button class="btn btn-danger btn-sm" onclick="deleteActualite(${a.id})">🗑️</button>` : '-'}
                            </td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addActualite(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
        await API.post('actualites.php', d);
        alert('✅ Actualité publiée avec succès !');
        navigateTo('informations');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteActualite(id) {
    if (!confirm('Supprimer cette actualité ?')) return;
    try {
        await API.delete(`actualites.php?id=${id}`);
        navigateTo('informations');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== QUESTIONS ==========
async function renderQuestions() {
    const res = await API.get('questions.php');
    cache.questions = res.data || [];
    const canRespond = ['admin','direction_technique'].includes(user.role);

    return `
        <div class="data-table">
            <table>
                <thead><tr><th>Produit</th><th>Question</th><th>Réponse</th><th>Statut</th>
                ${canRespond ? '<th>Action</th>' : ''}</tr></thead>
                <tbody>
                    ${cache.questions.map(q => `
                        <tr>
                            <td>${q.produit_nom || '-'}</td>
                            <td>${q.question}</td>
                            <td>${q.reponse || '<em style="color:#999">En attente</em>'}</td>
                            <td><span class="badge ${q.statut === 'repondue' ? 'success' : 'warning'}">${q.statut}</span></td>
                            ${canRespond ? `<td>
                                ${q.statut === 'en_attente' ? 
                                    `<button class="btn btn-primary btn-sm" onclick="repondre(${q.id})">Répondre</button>` :
                                    '✓'}
                            </td>` : ''}
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function repondre(id) {
    const reponse = prompt('Votre réponse :');
    if (!reponse) return;
    try {
        await API.put('questions.php', { id, reponse });
        alert('✅ Réponse enregistrée');
        navigateTo('questions');
    } catch (err) { alert('❌ ' + err.message); }
}

async function renderAbonnes() {
    const res = await API.get('abonnes.php');
    const list = res.data || [];

    return `
        <div class="form-card">
            <h2>📱 Abonnés WhatsApp (${list.filter(a=>a.statut==='confirme').length} confirmés / ${list.length} total)</h2>
            <p style="color:#666;">Les abonnés confirmés recevront les actualités via WhatsApp.</p>
        </div>
        <div class="data-table">
            <table>
                <thead><tr><th>Numéro</th><th>Nom</th><th>Code</th><th>Statut</th><th>Date</th><th>Action</th></tr></thead>
                <tbody>
                    ${list.map(a => `
                        <tr>
                            <td><strong>${a.telephone}</strong></td>
                            <td>${a.nom || '-'}</td>
                            <td><code>${a.code_accuse}</code></td>
                            <td><span class="badge ${a.statut==='confirme'?'success':a.statut==='en_attente'?'warning':'danger'}">${a.statut}</span></td>
                            <td>${a.date_abonnement}</td>
                            <td>
                                ${a.statut === 'confirme' ? `
                                    <a class="btn btn-primary btn-sm"
                                       href="https://wa.me/${a.telephone.replace('+','')}?text=${encodeURIComponent('Actualité ALIEVINO...')}"
                                       target="_blank">📤 Envoyer</a>
                                ` : ''}
                            </td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ========== HISTORIQUE ==========
async function renderHistorique() {
    const res = await API.get('historique.php');
    cache.historique = res.data || [];
    return `
        <div class="form-card">
            <h2>📜 Historique complet (${res.total || 0} entrées)</h2>
        </div>
        <div class="data-table">
            <table>
                <thead><tr><th>Utilisateur</th><th>Action</th><th>Table</th><th>IP</th><th>Date</th></tr></thead>
                <tbody>
                    ${cache.historique.map(h => `
                        <tr>
                            <td>${h.prenom ? `${h.prenom} ${h.nom}` : 'Anonyme'}</td>
                            <td>${h.action}</td>
                            <td><span class="badge info">${h.table_concernee || '-'}</span></td>
                            <td><code>${h.adresse_ip || '-'}</code></td>
                            <td>${h.date_action}</td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// ========== UTILISATEURS ==========
async function renderUtilisateurs() {
    const res = await API.get('utilisateurs.php');
    cache.utilisateurs = res.data || [];
    return `
        <div class="form-card">
            <h2>➕ Nouvel utilisateur</h2>
            <form onsubmit="addUtilisateur(event)">
                <div class="form-row">
                    <div class="form-group"><label>Nom *</label>
                        <input type="text" name="nom" required></div>
                    <div class="form-group"><label>Prénom *</label>
                        <input type="text" name="prenom" required></div>
                    <div class="form-group"><label>Email *</label>
                        <input type="email" name="email" required></div>
                    <div class="form-group"><label>Mot de passe * (min 6)</label>
                        <input type="password" name="mot_de_passe" required minlength="6"></div>
                    <div class="form-group"><label>Rôle</label>
                        <select name="role">
                            <option value="visiteur">Visiteur</option>
                            <option value="commercial">Service Commercial</option>
                            <option value="direction_technique">Direction Technique</option>
                            <option value="admin">Administrateur</option>
                        </select></div>
                    <div class="form-group"><label>Téléphone</label>
                        <input type="text" name="telephone"></div>
                </div>
                <button type="submit" class="btn btn-primary">Créer</button>
            </form>
        </div>
        <div class="data-table">
            <table>
                <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th><th>Action</th></tr></thead>
                <tbody>
                    ${cache.utilisateurs.map(u => `
                        <tr>
                            <td><strong>${u.prenom} ${u.nom}</strong></td>
                            <td>${u.email}</td>
                            <td><span class="badge info">${ROLE_NAMES[u.role]}</span></td>
                            <td><span class="badge ${u.actif == 1 ? 'success' : 'danger'}">${u.actif == 1 ? 'Actif' : 'Inactif'}</span></td>
                            <td>
                                ${u.actif == 1 && u.id != user.id ? 
                                    `<button class="btn btn-danger btn-sm" onclick="deleteUtilisateur(${u.id})">Désactiver</button>` :
                                    ''}
                            </td>
                        </tr>`).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addUtilisateur(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
        await API.post('utilisateurs.php', d);
        alert('✅ Utilisateur créé');
        navigateTo('utilisateurs');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteUtilisateur(id) {
    if (!confirm('Désactiver cet utilisateur ?')) return;
    try {
        await API.delete(`utilisateurs.php?id=${id}`);
        navigateTo('utilisateurs');
    } catch (err) { alert('❌ ' + err.message); }
}

// ========== PARAMETRES ==========
async function renderParametres() {
    const res = await API.get('parametres.php');
    const data = res.data || {};
    
    return `
        <div class="form-card">
            <h2>⚙️ Paramètres de l'application</h2>
            <p style="color:#666; margin-bottom:1.5rem;">Modifiez les informations affichées sur la page d'accueil.</p>
            
            <form onsubmit="updateParametres(event)">
                <h3 style="color:var(--primary); margin-bottom:1rem; font-size:1.1rem;">👤 Propriétaire</h3>
                <div class="form-row">
                    <div class="form-group">
                        <label>Nom du propriétaire</label>
                        <input type="text" name="nom_proprietaire" value="${data.nom_proprietaire || ''}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Texte de présentation (500 caractères max)</label>
                    <textarea name="texte_presentation" rows="4" maxlength="500" required>${data.texte_presentation || ''}</textarea>
                </div>
                <div class="form-group">
                    <label>Photo du propriétaire</label>
                    <input type="file" name="image" accept="image/*">
                    <small style="color:#999;">Laissez vide pour conserver l'image actuelle.</small>
                </div>

                <h3 style="color:var(--primary); margin-top:2rem; margin-bottom:1rem; font-size:1.1rem;">📢 Bannière défilante</h3>
                <div class="form-group">
                    <label>Texte qui défile (Laissez vide pour cacher la bannière)</label>
                    <textarea name="texte_defilant" rows="2" placeholder="Ex: 🚚 Livraison gratuite ce week-end !">${data.texte_defilant || ''}</textarea>
                </div>

                <button type="submit" class="btn btn-primary">Enregistrer les modifications</button>
            </form>
        </div>
    `;
}

async function updateParametres(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
        await API.upload('parametres.php', formData);
        alert('✅ Paramètres mis à jour avec succès !');
        navigateTo('parametres');
    } catch (err) { alert('❌ Erreur : ' + err.message); }
}

// ========== ACTIVITÉS ==========
async function renderActivites() {
    const res = await API.get('activites.php');
    cache.activites = res.data || [];

    return `
        <div class="form-card">
            <h2>🌟 Ajouter une activité</h2>
            <form onsubmit="addActivite(event)">
                <div class="form-group">
                    <label>Titre du bouton *</label>
                    <input type="text" name="titre" required placeholder="Ex: Atelier Découverte">
                </div>
                <div class="form-group">
                    <label>Texte explicatif</label>
                    <textarea name="description" rows="4" placeholder="Décrivez cette activité..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Créer l'activité</button>
            </form>
        </div>
        
        <div class="data-table">
            <table>
                <thead>
                    <tr>
                        <th>Titre (Bouton)</th>
                        <th>Texte explicatif</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${cache.activites.map(a => `
                        <tr>
                            <td><strong>${a.titre}</strong></td>
                            <td>${(a.description || '').substring(0, 100)}...</td>
                            <td>
                                <button class="btn btn-primary btn-sm" onclick="editActivite(${a.id})">✏️</button>
                                <button class="btn btn-danger btn-sm" onclick="deleteActivite(${a.id})">🗑️</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function addActivite(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    try {
        await API.post('activites.php', d);
        alert('✅ Activité créée avec succès !');
        navigateTo('activites');
    } catch (err) {
        alert('❌ ' + err.message);
    }
}

async function editActivite(id) {
    const a = cache.activites.find(x => x.id === id);
    const titre = prompt("Modifier le titre :", a.titre); if (titre === null) return;
    const desc = prompt("Modifier la description :", a.description); if (desc === null) return;
    try {
        await API.put('activites.php', { id, titre, description: desc });
        alert('✅ Modifié avec succès');
        navigateTo('activites');
    } catch (err) { alert('❌ ' + err.message); }
}

async function deleteActivite(id) {
    if (!confirm('Supprimer cette activité ?')) return;
    try {
        await API.delete(`activites.php?id=${id}`);
        navigateTo('activites');
    } catch (err) {
        alert('❌ ' + err.message);
    }
}

// ========== LOGOUT ==========
async function logout() {
    if (!confirm('Se déconnecter ?')) return;
    try { await API.get('auth.php?action=logout'); } catch {}
    window.location.href = 'login.html';
}