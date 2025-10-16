// tools/i18n_manager.js
(function() {
    'use strict';
    window.FancyBorderTools = window.FancyBorderTools || {};

    const translations = {
        es: {
            PREVIEW: "PREVISUALIZACIÓN",
            SURPRISE_ME: "¡Sorpréndeme!",
            COPY: "Copiar",
            COPIED: "¡Copiado!",
            PALETTE_TITLE: "PALETA PERSONALIZADA",
            MODE_ELLIPTIC: "Elíptico (8)",
            MODE_SYMMETRIC: "Simétrico (4)",
            COLOR_SELECTOR: "Seleccionar Color",
            COLOR_TITLE: "COLOR DE FONDO",
            APP_TITLE: "Generador de Borde Redondeado (Contorno)",
            
            // Radios Avanzados (Elípticos)
            TLH: "Sup. Izq. X",
            TRH: "Sup. Der. X",
            BRH: "Inf. Der. X",
            BLH: "Inf. Izq. X",
            TLV: "Sup. Izq. Y",
            TRV: "Sup. Der. Y",
            BRV: "Inf. Der. Y",
            BLV: "Inf. Izq. Y",
            
            // Radios Simples
            TOP: "Superior",
            BOTTOM: "Inferior",
            LEFT: "Izquierdo",
            RIGHT: "Derecho"
        },
        // Aquí se añade el idioma Inglés
        en: {
            PREVIEW: "PREVIEW",
            SURPRISE_ME: "Surprise Me!",
            COPY: "Copy",
            COPIED: "Copied!",
            PALETTE_TITLE: "CUSTOM PALETTE",
            MODE_ELLIPTIC: "Elliptical (8)",
            MODE_SYMMETRIC: "Symmetric (4)",
            COLOR_SELECTOR: "Select Color",
            COLOR_TITLE: "BACKGROUND COLOR",
            APP_TITLE: "Border Radius Generator (Contour)",
            
            // Radios Avanzados (Elliptical)
            TLH: "Top Left X",
            TRH: "Top Right X",
            BRH: "Bottom Right X",
            BLH: "Bottom Left X",
            TLV: "Top Left Y",
            TRV: "Top Right Y",
            BRV: "Bottom Right Y",
            BLV: "Bottom Left Y",
            
            // Radios Simple
            TOP: "Top",
            BOTTOM: "Bottom",
            LEFT: "Left",
            RIGHT: "Right"
        }
    };

    class I18nManager {
        constructor() {
            this.currentLang = 'es'; // Por defecto, español
        }
        
        get(key) {
            // Devuelve la traducción en el idioma actual, o la clave si no se encuentra
            return (translations[this.currentLang] && translations[this.currentLang][key]) || key;
        }

        setLanguage(lang) {
            if (translations[lang]) {
                this.currentLang = lang;
                // Dispara un evento para que la aplicación se re-renderice
                document.dispatchEvent(new CustomEvent('languageChange'));
            } else {
                console.warn(`Idioma '${lang}' no soportado.`);
            }
        }
    }

    // Exportamos la instancia única
    window.FancyBorderTools.I18nManager = new I18nManager();
})();