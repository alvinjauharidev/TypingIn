# TypingIn - Voice AI Typing Chrome Extension

> **Voice-powered typing with AI refinement for Content Creators.**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue?logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)](https://developer.chrome.com/docs/extensions/mv3/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

**English** | **[Bahasa Indonesia](READMEid.md)**

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Smart Voice Commands](#smart-voice-commands)
- [Navigation Mode (Jarvis)](#navigation-mode-jarvis)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Overview

**TypingIn** is a Chrome Extension that combines real-time voice-to-text transcription with Google Gemini AI text refinement. Built for content creators, writers, and professionals who want to type faster and smarter using their voice.

Speak naturally, and let AI polish your text into professional-quality output — all without leaving the browser.

---

## Features

| Feature | Description |
|---------|-------------|
| **Live Voice Typing** | Real-time speech-to-text using Web Speech API |
| **AI Text Refinement** | Automatically polish text with Google Gemini AI |
| **Smart Voice Commands** | Voice-triggered commands for PRD, Email, Translation, and more |
| **Navigation Mode** | Voice-controlled website navigation (Jarvis-style) |
| **Floating Widget** | Draggable glassmorphism UI that stays out of your way |
| **Bilingual Support** | Works in both Indonesian and English |
| **Secure** | API key stored locally via Chrome Sync Storage |
| **Shadow DOM** | Isolated UI that doesn't conflict with page styles |

---

## Screenshots

![TypingIn Widget](reference.png)

---

## Installation

### From Source (Developer Mode)

1. **Clone the repository**

   ```bash
   git clone https://github.com/malvinjauhari/TypingIn.git
   cd TypingIn
   ```

2. **Open Chrome Extensions page**

   Navigate to `chrome://extensions/` in your browser.

3. **Enable Developer Mode**

   Toggle the **Developer mode** switch in the top-right corner.

4. **Load Unpacked**

   Click **Load unpacked** and select the project directory.

5. **Pin the Extension**

   Click the puzzle icon in the Chrome toolbar and pin **TypingIn**.

---

## Configuration

### Get a Free Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **Create API Key**
4. Copy the generated key

### Set Up in Extension

1. Click the **TypingIn** icon in the Chrome toolbar
2. Paste your API Key in the input field
3. Click **Save Configuration**

Your API key is stored locally and never sent to third parties.

---

## Usage

### Voice Typing

1. Click any text input field on any webpage
2. Press `Shift + A` to start voice typing
3. Speak naturally — text appears in real-time
4. Press `Shift + Z` to stop

### AI Text Refinement (Voice Command)

1. Type or dictate your text first
2. Press `Shift + Q` to activate Voice Command
3. Speak your command (e.g., "Formalkan teks ini")
4. AI processes and replaces your text

### Toggle Widget

- Press `Ctrl + Shift + K` to show/hide the floating widget

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + Shift + K` | Toggle widget visibility |
| `Shift + A` | Start / Stop voice typing |
| `Shift + Z` | Stop voice typing |
| `Shift + Q` | Activate Smart Voice Command |
| `Shift + X` | Activate Navigation Mode (Jarvis) |
| `Escape` | Stop all voice activity |

---

## Smart Voice Commands

The Voice Command mode (`Shift + Q`) supports intelligent intent detection. Speak naturally and the extension will automatically route your request to the appropriate AI template.

| Voice Command | Action |
|---------------|--------|
| `"Buat PRD..."` | Generate a complete PRD document |
| `"Buat email..."` | Draft a professional email |
| `"Terjemahkan..."` | Translate between ID ↔ EN |
| `"Ringkas..."` | Summarize into 3-5 key sentences |
| `"Formalkan..."` | Convert to formal language |
| `"Jelaskan kode..."` | Explain code for beginners |
| `"Optimasi prompt..."` | Create a professional system prompt |
| Custom instruction | Any freeform instruction |

---

## Navigation Mode (Jarvis)

Press `Shift + X` to activate voice-controlled navigation. Say commands like:

- `"Buka Instagram"` — Opens Instagram
- `"Buka YouTube"` — Opens YouTube
- `"Buka Google"` — Opens Google
- `"Open ChatGPT"` — Opens ChatGPT

Supported sites include Instagram, TikTok, YouTube, Google, ChatGPT, Gemini, WhatsApp, GitHub, Facebook, Twitter/X, Netflix, LinkedIn, Shopee, Tokopedia, and more. Unknown terms trigger a Google search automatically.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Platform | Chrome Extension (Manifest V3) |
| UI | HTML5, CSS3, Shadow DOM |
| Voice | Web Speech API (webkitSpeechRecognition) |
| AI | Google Gemini API (gemini-2.5-flash) |
| Storage | Chrome Sync Storage API |
| Architecture | Content Script + Service Worker |

---

## Project Structure

```
TypingIn/
├── manifest.json       # Extension manifest (MV3)
├── background.js       # Service worker — Gemini API calls
├── content.js          # Content script — UI, voice logic, commands
├── popup.html          # Extension popup settings page
├── popup.js            # Popup logic (API key management)
├── styles.css          # Global styles
├── reference.png       # Screenshot
├── icons/              # Extension icons (SVG + PNG)
│   ├── icon.svg
│   ├── icon.png
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md           # This file (English)
└── READMEid.md         # Bahasa Indonesia
```

---

## Roadmap

- [ ] Multi-language voice recognition (EN, ID, JA, ZH)
- [ ] Custom prompt templates
- [ ] History & undo for AI refinements
- [ ] Offline mode with local speech engine
- [ ] Team/workspace collaboration features
- [ ] Published on Chrome Web Store

---

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## Contact

**Malvin Jauhari** — [GitHub](https://github.com/malvinjauhari)

Project Link: [https://github.com/malvinjauhari/TypingIn](https://github.com/malvinjauhari/TypingIn)
