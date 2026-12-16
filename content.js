// --- CONFIGURATION ---
let recognition = null;
let isListening = false;
let activeElement = null;
let overlay = null;
let shadowRoot = null;
let voiceCommandRecognition = null;
let isVoiceCommandActive = false;

// --- ROBUST INJECTION WITH SHADOW DOM (NEON PILL WIDGET) ---
function createOverlay() {
    // Check if already exists
    if (document.getElementById('typingin-host')) {
        console.log("TypingIn: Overlay already exists.");
        return;
    }

    try {
        // Create host element for Shadow DOM
        const host = document.createElement('div');
        host.id = 'typingin-host';
        host.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;pointer-events:none;';

        // Attach to body (or documentElement if body not ready)
        const target = document.body || document.documentElement;
        target.appendChild(host);

        // Create Shadow DOM (isolates from page CSS)
        shadowRoot = host.attachShadow({ mode: 'open' });

        // Inject styles and HTML into Shadow DOM
        shadowRoot.innerHTML = `
        <style>
        /* TypingIn - The Premium Touch (Cinematic Glass Design) */
        :host {
            --glass-surface: rgba(20, 20, 20, 0.7); /* Deep dark base */
            --glass-highlight: rgba(255, 255, 255, 0.08); /* Top highlight */
            --glass-border: rgba(255, 255, 255, 0.12); /* Hairline border */
            
            --accent-primary: #10b981; /* Emerald Green */
            --accent-glow: rgba(16, 185, 129, 0.4);
            
            --text-primary: rgba(255, 255, 255, 0.95);
        }

        #typingin-widget {
            all: initial;
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 52px; /* Precision sized */
            height: 52px;
            
            /* Glassmorphism & Depth */
            background: linear-gradient(
                145deg, 
                rgba(30, 30, 30, 0.9), 
                rgba(10, 10, 10, 0.95)
            );
            backdrop-filter: blur(24px) saturate(180%);
            -webkit-backdrop-filter: blur(24px) saturate(180%);
            
            /* Hairline Border & 3D Volume */
            border: 1px solid var(--glass-border);
            border-top: 1px solid rgba(255, 255, 255, 0.2); /* Rim light */
            border-radius: 999px;
            
            /* Cinematic Shadow */
            box-shadow: 
                0 8px 32px rgba(0, 0, 0, 0.4), /* Deep ambient */
                0 2px 8px rgba(0, 0, 0, 0.2), /* Soft detail */
                inset 0 1px 0 rgba(255, 255, 255, 0.1); /* Inner rim */
                
            z-index: 2147483647;
            display: flex;
            align-items: center;
            overflow: hidden;
            transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1); /* Ultra smooth ease */
            
            /* Apple-style Spring Entrance Animation */
            animation: widgetEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            opacity: 0; /* Start invisible */
            transform: translateY(20px) scale(0.9); /* Start position */
            
            pointer-events: all;
            cursor: grab;
            user-select: none;
            font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif;
            box-sizing: border-box;
            padding: 0;
        }

        @keyframes widgetEntrance {
            0% {
                opacity: 0;
                transform: translateY(40px) scale(0.8);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        #typingin-widget:hover {
            transform: translateY(-2px);
            box-shadow: 
                0 12px 40px rgba(0, 0, 0, 0.5),
                0 0 0 1px rgba(255, 255, 255, 0.15); /* Glow border effect */
        }

        #typingin-widget:active {
            cursor: grabbing;
            transform: scale(0.96);
        }

        #typingin-widget.expanded {
            width: 190px;
            justify-content: space-between;
            padding-right: 20px;
            background: linear-gradient(145deg, rgba(25, 25, 25, 0.95), rgba(5, 5, 5, 0.98));
            border-color: rgba(255, 255, 255, 0.15);
        }

        /* Logo Container - The Jewel */
        .typingin-logo-container {
            width: 50px;
            height: 50px;
            min-width: 50px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
        }
        
        /* Subtle glow behind icon */
        .typingin-logo-container::after {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%);
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .typingin-logo-container:hover::after {
            opacity: 1;
        }

        /* Icon: Minimalist, Thin Stroke */
        #typingin-icon {
            color: var(--text-primary);
            width: 20px;
            height: 20px;
            stroke-width: 1.5px; /* Thin stroke */
            opacity: 0.9;
            filter: drop-shadow(0 0 8px rgba(255,255,255,0.2)); /* Soft self-glow */
            transition: all 0.3s ease;
        }
        
        #typingin-widget.expanded #typingin-icon {
            color: var(--accent-primary);
            filter: drop-shadow(0 0 12px var(--accent-glow));
        }

        /* Visualizer Container */
        .typingin-visualizer {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px; /* Precision spacing */
            height: 24px;
            flex: 1;
            opacity: 0;
            transform: translateX(10px);
            transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1) 0.1s;
        }

        #typingin-widget.expanded .typingin-visualizer {
            opacity: 1;
            transform: translateX(0);
        }

        /* Organic Waveform */
        .bar {
            width: 3px;
            background: linear-gradient(to bottom, #ffffff, #a0a0a0); /* Gradient bar */
            height: 3px;
            border-radius: 10px; /* Fully rounded */
            transition: height 0.15s ease-out;
            opacity: 0.6;
        }

        /* Animation: Rich & Fluid */
        #typingin-widget.listening .bar {
            background: linear-gradient(to bottom, #34d399, #10b981); /* Emerald Gradient */
            animation: organicWave 1.4s infinite ease-in-out;
            box-shadow: 0 0 10px var(--accent-glow); /* Soft colored shadow */
            opacity: 1;
        }

        #typingin-widget.listening .bar:nth-child(1) { animation-delay: 0.0s; }
        #typingin-widget.listening .bar:nth-child(2) { animation-delay: 0.2s; }
        #typingin-widget.listening .bar:nth-child(3) { animation-delay: 0.4s; }
        #typingin-widget.listening .bar:nth-child(4) { animation-delay: 0.1s; }
        #typingin-widget.listening .bar:nth-child(5) { animation-delay: 0.3s; }

        @keyframes organicWave {
            0% { height: 4px; }
            50% { height: 22px; } /* Taller but smooth */
            100% { height: 4px; }
        }
        
        /* Floating Toast - Premium Glass with Flex Icon */
        .typingin-toast {
            position: fixed;
            bottom: 96px;
            right: 30px;
            
            /* Frosted Glass + Flex Layout */
            display: flex;
            align-items: center;
            gap: 12px; /* Spacing between icon and text */
            
            background: rgba(20, 20, 20, 0.9);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-left: 2px solid var(--accent-primary); /* Accent line */
            
            color: rgba(255, 255, 255, 0.95);
            padding: 10px 16px;
            border-radius: 12px;
            font-size: 13px;
            font-weight: 500;
            letter-spacing: 0.01em;
            
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
            z-index: 2147483646;
            
            opacity: 0;
            transform: translateY(12px) scale(0.98);
            transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
            pointer-events: none;
        }
        
        .typingin-toast svg {
            flex-shrink: 0;
        }
        
        .typingin-toast.show {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        </style>

        <div id="typingin-widget">
            <div class="typingin-logo-container" id="typingin-logo-btn" title="Klik: Voice Typing (Shift+A) | Tahan: Move">
                <svg id="typingin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
            </div>

            <div class="typingin-visualizer">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </div>
        </div>
        `;

        // Cache elements from Shadow DOM
        overlay = shadowRoot.getElementById('typingin-widget');
        const logoBtn = shadowRoot.getElementById('typingin-logo-btn');

        // Logic: Click on Logo toggles "Voice Typing" Mode
        logoBtn.addEventListener('click', (e) => {
            if (isDragging) return; // Ignore click if dragging
            toggleDictation();
        });

        // Add Drag Logic
        enableDrag(overlay);

        console.log("TypingIn: Neon Pill Widget created.");
    } catch (error) {
        console.error("TypingIn: Failed to create overlay:", error);
    }
}

// --- DRAG LOGIC ---
let isDragging = false;

function enableDrag(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    element.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e.preventDefault();

        // Get initial mouse cursor position
        pos3 = e.clientX;
        pos4 = e.clientY;

        isDragging = false;

        // CRITICAL: Disable transition for instant follow
        element.style.transition = 'none';

        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e.preventDefault();

        isDragging = true;

        // Calculate cursor movement
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        // Switch to absolute positioning if needed (first drag)
        if (element.style.bottom !== 'auto') {
            const rect = element.getBoundingClientRect();
            element.style.top = rect.top + 'px';
            element.style.left = rect.left + 'px';
            element.style.bottom = 'auto';
            element.style.right = 'auto';
            // Also unset width/height constraints if responsive? No, keep size fixed.
        }

        // Set the element's new position
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // Stop moving when mouse button is released
        document.onmouseup = null;
        document.onmousemove = null;

        // Restore transition for smooth hover effects
        // Use a timeout to ensure the drag settling doesn't animate weirdly
        requestAnimationFrame(() => {
            element.style.transition = 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)';
        });

        // Prevent immediate click if it was a drag
        setTimeout(() => isDragging = false, 100);
    }
}

// MutationObserver to re-inject if removed by page scripts
const observer = new MutationObserver(() => {
    if (!document.getElementById('typingin-host')) {
        console.log("TypingIn: Overlay removed, re-injecting...");
        createOverlay();
    }
});

// Start observing when DOM is ready
function startObserver() {
    const target = document.body || document.documentElement;
    observer.observe(target, { childList: true, subtree: false });
}

// --- SMART VOICE COMMAND: PROMPT TEMPLATES (SIMPLIFIED FOR SPEED) ---
const PROMPT_TEMPLATES = {
    PRD: {
        name: "PRD Document",
        prompt: `Buatlah Product Requirement Document (PRD) lengkap dengan struktur: Context, Problem, Goals, User Stories, Tech Requirements, Timeline. Input:`
    },
    EMAIL: {
        name: "Email Profesional",
        prompt: `Buatkan draft email profesional yang sopan, to-the-point, dengan struktur lengkap (Greeting, Body, Closing). Konteks:`
    },
    TRANSLATE: {
        name: "Terjemahan",
        prompt: `Terjemahkan teks berikut dengan gaya natural. Jika Indonesia → Inggris, jika Inggris → Indonesia. Teks:`
    },
    CODE_EXPLAIN: {
        name: "Penjelasan Kode",
        prompt: `Jelaskan kode berikut dengan bahasa sederhana untuk pemula, breakdown per fungsi. Kode:`
    },
    SUMMARIZE: {
        name: "Ringkasan",
        prompt: `Ringkas teks berikut menjadi 3-5 kalimat poin utama. Teks:`
    },
    FORMAL: {
        name: "Formalisasi",
        prompt: `Ubah teks berikut menjadi bahasa formal dan profesional dengan grammar sempurna. Teks:`
    },
    PROMPT_OPTIMIZER: {
        name: "Optimasi System Prompt",
        prompt: `Buatkan system prompt yang efektif untuk LLM dengan elemen: Role, Context, Instructions, Constraints, Output Format. Permintaan:`
    },
    DEFAULT: {
        name: "Perbaikan Umum",
        prompt: `Perbaiki teks berikut: grammar, ejaan, alur kalimat agar lebih profesional. Teks:`
    }
};

// --- INTENT DETECTION FUNCTION ---
function detectIntent(voiceInput) {
    const lowerInput = voiceInput.toLowerCase().trim();

    // PRD Mode
    if (lowerInput.startsWith("buat prd") || lowerInput.startsWith("bikin prd") ||
        lowerInput.startsWith("buatkan prd")) {
        return {
            mode: 'PRD',
            cleanInput: voiceInput.replace(/^(buat|bikin|buatkan)\s+prd\s+/i, "").trim()
        };
    }

    // Email Mode
    if (lowerInput.startsWith("buat email") || lowerInput.startsWith("draft email") ||
        lowerInput.startsWith("buatkan email")) {
        return {
            mode: 'EMAIL',
            cleanInput: voiceInput.replace(/^(buat|draft|buatkan)\s+email\s+/i, "").trim()
        };
    }

    // Translate Mode
    if (lowerInput.startsWith("terjemahkan") || lowerInput.startsWith("translate")) {
        return {
            mode: 'TRANSLATE',
            cleanInput: voiceInput.replace(/^(terjemahkan|translate)\s+/i, "").trim()
        };
    }

    // Code Explain Mode
    if (lowerInput.startsWith("jelaskan kode") || lowerInput.startsWith("explain code") ||
        lowerInput.startsWith("apa fungsi kode")) {
        return {
            mode: 'CODE_EXPLAIN',
            cleanInput: voiceInput.replace(/^(jelaskan|explain|apa\s+fungsi)\s+(kode|code)\s+/i, "").trim()
        };
    }

    // Summarize Mode
    if (lowerInput.startsWith("ringkas") || lowerInput.startsWith("summarize") ||
        lowerInput.startsWith("buatkan ringkasan")) {
        return {
            mode: 'SUMMARIZE',
            cleanInput: voiceInput.replace(/^(ringkas|summarize|buatkan\s+ringkasan)\s+/i, "").trim()
        };
    }

    // Formal Mode
    if (lowerInput.startsWith("buat lebih formal") || lowerInput.startsWith("formalkan") ||
        lowerInput.startsWith("make it formal")) {
        return {
            mode: 'FORMAL',
            cleanInput: voiceInput.replace(/^(buat\s+lebih\s+formal|formalkan|make\s+it\s+formal)\s+/i, "").trim()
        };
    }

    // Prompt Optimizer Mode
    if (lowerInput.startsWith("optimasi prompt") || lowerInput.startsWith("optimize prompt") ||
        lowerInput.startsWith("buatkan prompt") || lowerInput.startsWith("perbaiki prompt")) {
        return {
            mode: 'PROMPT_OPTIMIZER',
            cleanInput: voiceInput.replace(/^(optimasi|optimize|buatkan|perbaiki)\s+prompt\s+/i, "").trim()
        };
    }

    // Default Mode (general instruction)
    return {
        mode: 'DEFAULT',
        cleanInput: voiceInput
    };
}

// --- TOAST ICONS SYSTEM (SVG) ---
const TOAST_ICONS = {
    SUCCESS: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    ERROR: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    LISTENING: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ccff00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>',
    NAV: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    SEARCH: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    INFO: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    TARGET: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>'
};

// --- SHOW TOAST NOTIFICATION (Updated for SVG Icons) ---
function showToast(message, type = 'INFO', duration = 3000) {
    let toast = shadowRoot.getElementById('typingin-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'typingin-toast';
        toast.className = 'typingin-toast';
        shadowRoot.appendChild(toast);
    }

    // Get icon SVG
    const icon = TOAST_ICONS[type] || TOAST_ICONS.INFO;

    // Set content with Flex-friendly structure
    toast.innerHTML = `${icon} <span style="font-weight: 500;">${message}</span>`;

    // Force reflow
    void toast.offsetWidth;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// --- PROCESS VOICE COMMAND WITH INTENT DETECTION ---
function processVoiceCommand(voiceInput) {
    console.log("TypingIn: Processing voice command:", voiceInput);

    if (!activeElement) {
        showToast('Tidak ada text input yang aktif!', 'ERROR');
        return;
    }

    // Get current text
    let currentText = '';
    if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
        currentText = activeElement.value;
    } else if (activeElement.isContentEditable) {
        currentText = activeElement.innerText || activeElement.textContent;
    }

    // Detect intent
    const intent = detectIntent(voiceInput);
    const template = PROMPT_TEMPLATES[intent.mode];

    showToast(`Mode: ${template.name}`, 'TARGET');

    // Build prompt
    let finalPrompt;
    if (intent.mode === 'DEFAULT') {
        finalPrompt = `Perbaiki teks sesuai instruksi: "${intent.cleanInput}". Teks: "${currentText}"`;
    } else {
        const context = intent.cleanInput || currentText;
        finalPrompt = `${template.prompt}\n\n${context}`;
    }

    // Send to background
    chrome.runtime.sendMessage({
        action: "refineText",
        text: currentText,
        customPrompt: finalPrompt
    }, (response) => {
        if (chrome.runtime.lastError) {
            showToast('Connection Error', 'ERROR');
            return;
        }

        if (response && response.success) {
            replaceTextInActiveElement(response.data);
            showToast('Selesai!', 'SUCCESS');
        } else {
            showToast('AI Error: ' + (response ? response.error : 'Unknown'), 'ERROR');
        }
    });
}

// --- NAVIGATION MODE (JARVIS) ---
const SITE_MAP = {
    "instagram": "https://www.instagram.com",
    "ig": "https://www.instagram.com",
    "tiktok": "https://www.tiktok.com",
    "tt": "https://www.tiktok.com",
    "youtube": "https://www.youtube.com",
    "yt": "https://www.youtube.com",
    "google": "https://www.google.com",
    "chatgpt": "https://chatgpt.com",
    "gemini": "https://gemini.google.com",
    "whatsapp": "https://web.whatsapp.com",
    "wa": "https://web.whatsapp.com",
    "github": "https://github.com",
    "facebook": "https://www.facebook.com",
    "fb": "https://www.facebook.com",
    "twitter": "https://twitter.com",
    "x": "https://x.com",
    "netflix": "https://www.netflix.com",
    "linkedin": "https://www.linkedin.com",
    "shopee": "https://shopee.co.id",
    "tokopedia": "https://tokopedia.com",
    "bukalapak": "https://bukalapak.com",
    "lazada": "https://lazada.co.id",
    "tiktokshop": "https://shop.tiktok.com"

};

let navigationRecognition = null;
let isNavigationActive = false;

function startNavigationMode() {
    console.log("TypingIn: Starting Navigation Mode (Jarvis)...");

    if (!('webkitSpeechRecognition' in window)) {
        alert("Browser tidak mendukung Voice Command.");
        return;
    }

    if (isListening) stopDictation();
    if (isVoiceCommandActive && voiceCommandRecognition) voiceCommandRecognition.stop();

    if (!navigationRecognition) {
        navigationRecognition = new webkitSpeechRecognition();
        navigationRecognition.continuous = false;
        navigationRecognition.interimResults = false;
        navigationRecognition.lang = 'id-ID';
        navigationRecognition.maxAlternatives = 1;

        navigationRecognition.onstart = () => {
            isNavigationActive = true;
            if (overlay) {
                overlay.classList.add('expanded');
                overlay.classList.add('listening');
            }
            showToast('Jarvis Mode: "Buka [Website]..."', 'NAV');
        };

        navigationRecognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            if (transcript) processNavigationCommand(transcript);
        };

        navigationRecognition.onend = () => {
            isNavigationActive = false;
            setTimeout(() => {
                if (!isNavigationActive && !isListening && !isVoiceCommandActive && overlay) {
                    overlay.classList.remove('listening');
                    overlay.classList.remove('expanded');
                }
            }, 1500);
        };

        navigationRecognition.onerror = (e) => {
            console.error("Navigation Error:", e.error);
            if (overlay) {
                overlay.classList.remove('listening');
                overlay.classList.remove('expanded');
            }
            showToast('Error: ' + e.error, 'ERROR');
        };
    }

    try {
        navigationRecognition.start();
    } catch (error) {
        showToast('Gagal memulai navigasi', 'ERROR');
    }
}

function processNavigationCommand(transcript) {
    console.log("TypingIn Navigation:", transcript);
    let lowerInput = transcript.toLowerCase().trim();
    lowerInput = lowerInput.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");

    let target = "";
    if (lowerInput.startsWith("buka ")) target = lowerInput.substring(5).trim();
    else if (lowerInput.startsWith("open ")) target = lowerInput.substring(5).trim();
    else target = lowerInput;

    if (!target) {
        showToast('Perintah tidak jelas', 'ERROR');
        return;
    }

    const mapKey = target.replace(/\s+/g, '');
    let url = SITE_MAP[mapKey];

    if (url) {
        showToast(`Membuka ${target}...`, 'SUCCESS');
        chrome.runtime.sendMessage({ action: "open_tab", url: url });
    } else {
        showToast(`Searching: "${target}"`, 'SEARCH');
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(target)}`;
        chrome.runtime.sendMessage({ action: "open_tab", url: searchUrl });
    }
}

// --- VOICE COMMAND (AUTO-SUBMIT) LOGIC ---
function startVoiceCommand() {
    console.log("TypingIn: Starting Voice Command mode...");

    if (!('webkitSpeechRecognition' in window)) {
        alert("Browser tidak mendukung Voice Command.");
        return;
    }

    if (isListening) stopDictation();

    if (!voiceCommandRecognition) {
        voiceCommandRecognition = new webkitSpeechRecognition();
        voiceCommandRecognition.continuous = false;
        voiceCommandRecognition.interimResults = false;
        voiceCommandRecognition.lang = 'id-ID';
        voiceCommandRecognition.maxAlternatives = 1;

        voiceCommandRecognition.onstart = () => {
            isVoiceCommandActive = true;
            // Visual feedback: Expand widget & animate
            if (overlay) {
                overlay.classList.add('expanded');
                overlay.classList.add('listening');
            }
            showToast('Mendengarkan Perintah...', 'LISTENING');
        };

        voiceCommandRecognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            if (transcript) processVoiceCommand(transcript);
        };

        voiceCommandRecognition.onend = () => {
            isVoiceCommandActive = false;
            if (overlay && !isListening) {
                overlay.classList.remove('listening');
                overlay.classList.remove('expanded');
            }
        };

        voiceCommandRecognition.onerror = (e) => {
            console.error("Voice Command Error:", e.error);
            if (overlay) {
                overlay.classList.remove('listening');
                overlay.classList.remove('expanded');
            }
            if (e.error === 'no-speech') showToast('Tidak ada suara', 'ERROR');
            else showToast('Error: ' + e.error, 'ERROR');
        };
    }

    try {
        voiceCommandRecognition.start();
    } catch (error) {
        showToast('Gagal memulai', 'ERROR');
    }
}


// --- CORE LOGIC ---
function initSpeechRecognition() {
    if (!('webkitSpeechRecognition' in window)) return;

    recognition = new webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'id-ID';

    recognition.onstart = () => {
        isListening = true;
        if (overlay) {
            overlay.classList.add('expanded');
            overlay.classList.add('listening');
        }
        // showToast('🎤 Voice Typing Aktif');
    };

    recognition.onend = () => {
        isListening = false;
        if (overlay) {
            overlay.classList.remove('listening');
            overlay.classList.remove('expanded');
        }
    };

    recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript + ' ';
            }
        }
        if (finalTranscript && activeElement) {
            insertTextToActiveElement(finalTranscript);
        }
    };

    recognition.onerror = (event) => {
        showToast('Error: ' + event.error, 'ERROR');
        stopDictation();
    };
}

function insertTextToActiveElement(text) {
    if (!activeElement) return;
    try {
        if (activeElement.isContentEditable) {
            activeElement.focus();
            document.execCommand('insertText', false, text);
        } else if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
            const start = activeElement.selectionStart || 0;
            const end = activeElement.selectionEnd || 0;
            const value = activeElement.value;
            activeElement.value = value.substring(0, start) + text + value.substring(end);
            activeElement.selectionStart = activeElement.selectionEnd = start + text.length;
            activeElement.dispatchEvent(new Event('input', { bubbles: true }));
        }
    } catch (e) { console.error(e); }
}

function refineText() {
    // Legacy function support via shortcut? Or redundant now?
    // User didn't ask to remove logic, just UI. 
    // Shift+Q covers AI interaction.
}

function replaceTextInActiveElement(newText) {
    try {
        if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
            activeElement.value = newText;
            activeElement.dispatchEvent(new Event('input', { bubbles: true }));
        } else if (activeElement.isContentEditable) {
            activeElement.focus();
            document.execCommand('selectAll', false, null);
            document.execCommand('insertText', false, newText);
        }
    } catch (e) { console.error(e); }
}

// --- STATE MANAGEMENT ---
function toggleOverlay() {
    if (!overlay) createOverlay();

    // We don't really close/hide the overlay in this concept?
    // User said: "Mode Standar (Idle): Hanya akan terlihat bulatan kecil (logo) melayang"
    // So "Toggle Overlay" might mean "Ensure it is visible/created".
    // Or maybe hide it completely?
    // Let's keep Ctrl+Shift+K to toggle visibility (display:none vs flex).

    // Check visibility
    const isHidden = overlay.style.display === 'none';
    if (isHidden) {
        overlay.style.display = 'flex';
        // Auto focus logic
        const el = document.activeElement;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
            activeElement = el;
        }
        if (!recognition) initSpeechRecognition();
    } else {
        // Since it's a floating widget, maybe we don't hide it unless user wants to?
        // But let's keep the existing toggle behavior for user control.
        overlay.style.display = 'none';
        stopDictation();
    }
}

function toggleDictation() {
    if (isListening) {
        stopDictation();
    } else {
        if (!recognition) initSpeechRecognition();
        try { recognition.start(); } catch (e) { }
    }
}

function stopDictation() {
    if (recognition && isListening) recognition.stop();
    if (voiceCommandRecognition && isVoiceCommandActive) voiceCommandRecognition.stop();
}

// --- EVENT LISTENERS ---
document.addEventListener('keydown', (e) => {
    // Toggle Widget Visibility
    if (e.ctrlKey && e.shiftKey && (e.key === 'K' || e.key === 'k')) {
        e.preventDefault();
        // If overlay doesn't exist, create it (and it will be visible)
        if (!overlay) createOverlay();
        else toggleOverlay(); // Toggle display property
    }

    if (e.key === 'Escape') {
        stopDictation();
    }

    // Shift + A: Voice Typing
    if (e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        if (!overlay) createOverlay();
        if (overlay.style.display === 'none') overlay.style.display = 'flex';

        // Auto focus
        if (!activeElement && document.activeElement) activeElement = document.activeElement;

        toggleDictation();
    }

    // Shift + Z: Stop
    if (e.shiftKey && (e.key === 'Z' || e.key === 'z')) {
        e.preventDefault();
        stopDictation();
    }

    // Shift + Q: Voice Command
    if (e.shiftKey && (e.key === 'Q' || e.key === 'q')) {
        e.preventDefault();
        if (!overlay) createOverlay();
        if (overlay.style.display === 'none') overlay.style.display = 'flex';

        if (!activeElement && document.activeElement) activeElement = document.activeElement;

        startVoiceCommand();
    }

    // Shift + X: Navigation Mode (Jarvis 2.0)
    if (e.shiftKey && (e.key === 'X' || e.key === 'x')) {
        e.preventDefault();

        // Ensure widget is visible
        if (!overlay) createOverlay();
        if (overlay.style.display === 'none') {
            overlay.style.display = 'flex';
            // Force reflow for entrance animation if needed
            void overlay.offsetWidth;
        }

        startNavigationMode();
    }
}, true);

document.addEventListener('focusin', (e) => {
    if (overlay && overlay.style.display !== 'none') {
        const el = e.target;
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable) {
            activeElement = el;
        }
    }
}, true);

document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopDictation();
});

// Init
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        createOverlay();
        startObserver();
    });
} else {
    createOverlay();
    startObserver();
}

console.log("TypingIn: Content script loaded (Neon Pill Widget).");
