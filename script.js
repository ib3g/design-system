// Initialize Lucide Icons
lucide.createIcons();

// Initialize Flatpickr
flatpickr("#datepicker", {
    locale: "fr",
    dateFormat: "d/m/Y",
});

flatpickr(".modern-date", {
    mode: "range",
    locale: "fr",
    dateFormat: "d/m/Y",
});

flatpickr(".datepicker-single", {
    mode: "single",
    locale: "fr",
    dateFormat: "d/m/Y",
});

// Time Picker
flatpickr("#timepicker", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",
    locale: "fr",
    time_24hr: true
});

// DateTime Picker
flatpickr("#datetimepicker", {
    enableTime: true,
    dateFormat: "d/m/Y H:i",
    locale: "fr",
    time_24hr: true
});

// Inline Calendar
flatpickr("#inline-calendar", {
    inline: true,
    locale: "fr",
    dateFormat: "d/m/Y"
});

// Month Picker
flatpickr("#monthpicker", {
    locale: "fr",
    plugins: [],
    dateFormat: "F Y"
});

// Multi-Date Picker
flatpickr("#multipicker", {
    mode: "multiple",
    locale: "fr",
    dateFormat: "d/m/Y",
    conjunction: ", "
});

// Number Stepper
function updateStepper(delta) {
    const input = document.getElementById('stepper-value');
    let value = parseInt(input.value) || 0;
    value = Math.max(0, Math.min(100, value + delta));
    input.value = value;

    // Animation feedback
    input.style.transform = 'scale(1.1)';
    setTimeout(() => {
        input.style.transform = 'scale(1)';
    }, 100);
}

// Configuration state
const config = {
    primary: "#0F1F33",
    secondary: "#234B7D",
    accent: "#A88C4A",
    bg: "#F3F5F7",
    textMain: "#1C2430",
    textSec: "#6B7280",
    fontFamily: "Poppins",
    radius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        full: "9999px"
    },
    shadows: {
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
    },
    semantic: {
        success: "#3FA37C",
        warning: "#F59E0B",
        danger: "#D14C4C",
        info: "#234B7D"
    }
};

// Presets Definition - Toutes les couleurs CAPX utilisées
// Couleurs disponibles: #0F1F33 (Bleu Nuit), #234B7D (Bleu), #8FAEA2 (Vert d'eau), #A88C4A/#B89A5A (Doré), #CBBEAC (Taupe)
const presets = [
    {
        name: "Corporate",
        group: "capx",
        colors: {
            primary: "#0F1F33",      // Bleu Nuit - éléments principaux
            secondary: "#234B7D",    // Bleu - actions secondaires
            accent: "#A88C4A",       // Doré - accents, CTA premium
            tertiary: "#8FAEA2",     // Vert d'eau - éléments tertiaires
            neutral: "#CBBEAC",      // Taupe - fonds neutres, séparateurs
            bg: "#F3F5F7",
            textMain: "#1C2430",
            textSec: "#6B7280"
        }
    },
    {
        name: "Executive",
        group: "capx",
        colors: {
            primary: "#0F1F33",
            secondary: "#234B7D",
            accent: "#B89A5A",       // Doré plus lumineux
            tertiary: "#8FAEA2",
            neutral: "#CBBEAC",
            bg: "#F3F5F7",
            textMain: "#1C2430",
            textSec: "#6B7280"
        }
    },
    {
        name: "Premium",
        group: "capx",
        colors: {
            primary: "#234B7D",      // Bleu comme primary
            secondary: "#0F1F33",    // Bleu Nuit en secondary
            accent: "#A88C4A",
            tertiary: "#8FAEA2",
            neutral: "#CBBEAC",
            bg: "#F3F5F7",
            textMain: "#1C2430",
            textSec: "#6B7280"
        }
    },
    {
        name: "Nature",
        group: "capx",
        colors: {
            primary: "#0F1F33",
            secondary: "#8FAEA2",    // Vert d'eau en secondary
            accent: "#A88C4A",
            tertiary: "#234B7D",     // Bleu en tertiary
            neutral: "#CBBEAC",
            bg: "#F3F5F7",
            textMain: "#1C2430",
            textSec: "#6B7280"
        }
    },
    {
        name: "Élégance",
        group: "capx",
        colors: {
            primary: "#0F1F33",
            secondary: "#CBBEAC",    // Taupe en secondary
            accent: "#B89A5A",
            tertiary: "#8FAEA2",
            neutral: "#234B7D",      // Bleu en neutral
            bg: "#F3F5F7",
            textMain: "#1C2430",
            textSec: "#6B7280"
        }
    },
    // ==========================================
    // FIGMA - Design System
    // ==========================================
    {
        name: "Foundation",
        group: "capx",
        colors: {
            primary: "#101828",      // Gray/900 - Titres principaux (sombre)
            secondary: "#475467",    // Gray/600 - Textes corps
            accent: "#B89A5A",       // Primary/500 - Doré CTA (boutons Contacter, Demander)
            tertiary: "#667085",     // Gray/500 - Labels, texte tertiaire
            neutral: "#EAECF0",      // Gray/200 - Bordures, séparateurs
            bg: "#FFFFFF",           // Base/White - Fond principal
            textMain: "#101828",     // Gray/900 - Titres
            textSec: "#475467"       // Gray/600 - Texte secondaire
        }
    }
];

// UI Elements
const pickers = {
    primary: document.getElementById('primary-picker'),
    secondary: document.getElementById('secondary-picker'),
    accent: document.getElementById('accent-picker'),
    bg: document.getElementById('bg-picker'),
    textMain: document.getElementById('text-main-picker'),
    textSec: document.getElementById('text-sec-picker')
};

const hexTexts = {
    primary: document.getElementById('primary-hex'),
    secondary: document.getElementById('secondary-hex'),
    accent: document.getElementById('accent-hex'),
    bg: document.getElementById('bg-hex'),
    textMain: document.getElementById('text-main-hex'),
    textSec: document.getElementById('text-sec-hex')
};

// Update CSS Variables
function updateCSS(key, value) {
    const cssVarMap = {
        primary: '--color-primary',
        secondary: '--color-secondary',
        accent: '--color-accent',
        bg: '--color-bg',
        textMain: '--color-text-main',
        textSec: '--color-text-secondary'
    };
    document.documentElement.style.setProperty(cssVarMap[key], value);
    config[key] = value;
    if (hexTexts[key]) hexTexts[key].textContent = value.toUpperCase();
}

// Handle Picker Changes
Object.keys(pickers).forEach(key => {
    pickers[key].addEventListener('input', (e) => {
        updateCSS(key, e.target.value);
    });
});

// Font Switching Logic
const fontSelector = document.getElementById('font-selector');
if (fontSelector) {
    fontSelector.addEventListener('change', (e) => {
        const font = e.target.value;
        config.fontFamily = font;
        document.body.style.setProperty('font-family', `'${font}', system-ui, -apple-system, sans-serif`, 'important');
    });
}

// Render Presets
const presetContainer = document.getElementById('preset-container');

presets.forEach((preset, index) => {
    const card = document.createElement('div');
    card.className = `preset-card ${index === 0 ? 'active' : ''}`;
    card.innerHTML = `
        <div class="preset-colors">
            <div class="color-dot" style="background: ${preset.colors.primary}" title="Primary"></div>
            <div class="color-dot" style="background: ${preset.colors.secondary}" title="Secondary"></div>
            <div class="color-dot" style="background: ${preset.colors.accent}" title="Accent"></div>
            <div class="color-dot" style="background: ${preset.colors.tertiary}" title="Tertiary"></div>
            <div class="color-dot" style="background: ${preset.colors.neutral}" title="Neutral"></div>
        </div>
        <div class="preset-name">${preset.name}</div>
    `;
    card.onclick = () => {
        document.querySelectorAll('.preset-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        applyPreset(preset.colors);
    };
    presetContainer.appendChild(card);
});

function applyPreset(colors) {
    Object.keys(colors).forEach(key => {
        if (pickers[key]) {
            pickers[key].value = colors[key];
            updateCSS(key, colors[key]);
        }
    });
}

// Custom Select Logic
const demoSelect = document.getElementById('demo-select');
const selectDisplay = demoSelect.querySelector('.select-display');
const selectDropdown = document.getElementById('select-dropdown');
const selectLabel = document.getElementById('select-label');

selectDisplay.onclick = (e) => {
    e.stopPropagation();
    selectDropdown.classList.toggle('active');
};

document.querySelectorAll('.select-option').forEach(option => {
    option.onclick = (e) => {
        selectLabel.textContent = option.textContent;
        selectDropdown.classList.remove('active');
        e.stopPropagation();
    };
});

window.onclick = () => {
    selectDropdown.classList.remove('active');
};

// Modal Logic
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        lucide.createIcons(); // Ensure icons inside dynamic content are rendered
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Drawer Logic
function toggleDrawer(id, show) {
    const drawer = document.getElementById(id);
    if (drawer) {
        drawer.classList.toggle('active', show);
        if (show) lucide.createIcons();
    }
}

// Export Functions
function exportCSS() {
    const cssContent = `/* 
 * CAPX Design System - Generated CSS
 * Version: 1.0 
 * Date: ${new Date().toLocaleDateString()}
 */

:root {
    /* Brand Colors */
    --color-primary: ${config.primary};
    --color-secondary: ${config.secondary};
    --color-accent: ${config.accent};
    
    /* Backgrounds */
    --color-bg: ${config.bg};
    --color-surface: #FFFFFF;
    
    /* Typography */
    --font-family: '${config.fontFamily}', system-ui, sans-serif;
    --color-text-main: ${config.textMain};
    --color-text-secondary: ${config.textSec};
    
    /* Semantic Colors */
    --color-success: ${config.semantic.success};
    --color-warning: ${config.semantic.warning};
    --color-danger: ${config.semantic.danger};
    --color-info: ${config.semantic.info};
    
    /* Layout Variables */
    --radius-sm: ${config.radius.sm};
    --radius-md: ${config.radius.md};
    --radius-lg: ${config.radius.lg};
    --radius-full: ${config.radius.full};
    
    /* Shadows */
    --shadow-sm: ${config.shadows.sm};
    --shadow-md: ${config.shadows.md};
    --shadow-lg: ${config.shadows.lg};
}

/* Base Body Styles */
body {
    font-family: var(--font-family);
    background-color: var(--color-bg);
    color: var(--color-text-main);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
}`;
    downloadFile(cssContent, 'capx-design-system.css', 'text/css');
}

function exportJSON() {
    const exportData = {
        meta: {
            name: "CAPX Design System",
            version: "1.0",
            exportedAt: new Date().toISOString()
        },
        typography: {
            mainFont: config.fontFamily,
            fallback: "system-ui, -apple-system, sans-serif",
            colors: {
                main: config.textMain,
                secondary: config.textSec
            }
        },
        palette: {
            primary: config.primary,
            secondary: config.secondary,
            accent: config.accent,
            background: config.bg,
            surface: "#FFFFFF"
        },
        semantic: config.semantic,
        layout: {
            borderRadius: config.radius,
            shadows: config.shadows
        }
    };
    downloadFile(JSON.stringify(exportData, null, 2), 'capx-design-system.json', 'application/json');
}

function downloadFile(content, fileName, contentType) {
    const a = document.createElement("a");
    const file = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(a.href);
}

// Initialize with first preset
applyPreset(presets[0].colors);

// ========================================
// INTERACTIVE TABS
// ========================================
document.querySelectorAll('.tabs').forEach(tabContainer => {
    const tabs = tabContainer.querySelectorAll('.tab-item');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
});

// ========================================
// INTERACTIVE SWITCHES
// ========================================
document.querySelectorAll('.switch input').forEach(switchEl => {
    switchEl.addEventListener('change', (e) => {
        // Visual feedback animation
        const slider = e.target.nextElementSibling;
        slider.style.transform = 'scale(1.05)';
        setTimeout(() => {
            slider.style.transform = 'scale(1)';
        }, 150);
    });
});

// ========================================
// SLIDER VALUE DISPLAY
// ========================================
document.querySelectorAll('input[type="range"]').forEach(slider => {
    slider.addEventListener('input', (e) => {
        // Optional: could show value tooltip
        const value = e.target.value;
        e.target.style.setProperty('--slider-progress', `${value}%`);
    });
});

// ========================================
// TOAST NOTIFICATIONS
// ========================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle';
    if (type === 'error') iconName = 'alert-octagon';
    if (type === 'warning') iconName = 'alert-triangle';

    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="${iconName}" style="width: 20px; height: 20px;"></i>
        </div>
        <div class="toast-content" style="font-size: 0.875rem; font-weight: 500;">
            ${message}
        </div>
    `;

    container.appendChild(toast);
    lucide.createIcons();

    // Auto remove after 5s
    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 5000);
}
