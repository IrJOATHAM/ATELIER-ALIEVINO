// ==========================================
// Fichier : js/api.js
// Rôle : Gestion des appels à l'API PHP
// ==========================================

const API_BASE = 'api/';

/**
 * Fonction principale pour communiquer avec le serveur
 */
async function apiCall(endpoint, options = {}) {
    const url = API_BASE + endpoint;
    
    // Configuration par défaut
    const config = {
        credentials: 'same-origin', // Très important pour garder la session PHP active
        headers: {
            'Accept': 'application/json'
        },
        ...options
    };

    // Gestion des données à envoyer
    if (config.body) {
        if (config.body instanceof FormData) {
            // Si c'est un fichier (FormData), on laisse le navigateur gérer le Content-Type
        } else {
            // Si c'est du JSON, on l'encode et on ajoute le bon header
            config.headers['Content-Type'] = 'application/json';
            if (typeof config.body !== 'string') {
                config.body = JSON.stringify(config.body);
            }
        }
    }

    try {
        const response = await fetch(url, config);
        
        // On lit la réponse en texte brut d'abord
        const text = await response.text();
        
        let data;
        try {
            // On essaie de transformer le texte en objet JSON
            data = JSON.parse(text);
        } catch (parseError) {
            // Si ça échoue, c'est que PHP a renvoyé du HTML (souvent une erreur fatale)
            console.error(`[API Erreur] Le serveur n'a pas renvoyé du JSON pour ${url}.`);
            console.error(`[API Réponse brute] :`, text);
            
            // On nettoie le message pour l'utilisateur
            let cleanError = "Erreur de communication avec le serveur PHP.";
            if (text.includes("Fatal error") || text.includes("Parse error") || text.includes("Warning")) {
                cleanError = "Une erreur PHP est survenue. Vérifiez la console (F12) pour plus de détails.";
            }
            
            throw new Error(cleanError);
        }

        // Si le serveur a renvoyé une erreur (success: false)
        const responseData = data && typeof data === 'object' ? data : {};
        if (!response.ok || responseData.success === false) {
            const msg = responseData.error || responseData.message || `Erreur HTTP ${response.status}`;
            const err = new Error(msg);
            err.status = response.status;
            err.payload = data;
            throw err;
        }

        // Tout s'est bien passé, on renvoie les données
        return data;

    } catch (error) {
        if (error.status === 401 && !endpoint.includes('auth.php')) {
            window.location.href = 'login.html';
            return;
        }
        console.error(`[API Error] Endpoint: ${endpoint}`, error);
        throw error;
    }
}

// ==========================================
// Raccourcis pour simplifier les appels
// ==========================================
const API = {
    // Requêtes GET (lire)
    get: (endpoint) => apiCall(endpoint, { method: 'GET' }),
    
    // Requêtes POST en JSON (créer)
    post: (endpoint, body) => apiCall(endpoint, { method: 'POST', body }),
    
    // Requêtes PUT en JSON (modifier)
    put: (endpoint, body) => apiCall(endpoint, { method: 'PUT', body }),
    
    // Requêtes DELETE (supprimer)
    delete: (endpoint) => apiCall(endpoint, { method: 'DELETE' }),
    
    // Envoi de fichiers (upload d'images)
    upload: (endpoint, formData) => apiCall(endpoint, { method: 'POST', body: formData }),
};