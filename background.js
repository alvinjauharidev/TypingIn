// background.js handles the API calls to keep them secure and avoid CORS issues on content pages

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "refineText") {
        handleRefineText(request.text, request.customPrompt, sendResponse);
        return true; // Indicates asynchronous response
    }

    // Handle Tab Navigation (Jarvis Mode)
    if (request.action === "open_tab") {
        chrome.tabs.create({ url: request.url });
        return true;
    }
});

async function handleRefineText(text, customPrompt, sendResponse) {
    try {
        // Retrieve API Key from storage
        const data = await chrome.storage.sync.get("geminiApiKey");
        const apiKey = data.geminiApiKey;

        if (!apiKey) {
            sendResponse({ success: false, error: "API Key belum diatur. Silakan atur di popup extension." });
            return;
        }

        // Use custom prompt if provided (for Voice Command), otherwise use default
        const prompt = customPrompt || `
      Anda adalah asisten editor profesional.
      Tugas: Tulis ulang teks berikut agar lebih profesional, jelas, dan enak dibaca (flow mengalir).
      Bahasa: Sesuaikan dengan bahasa input (Indonesia atau Inggris).
      Output: HANYA berikan hasil teks yang sudah dirapikan tanpa pembuka/penutup/quotes.
      
      Teks Asli: "${text}"
    `;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            }
        );

        const result = await response.json();

        if (result.error) {
            throw new Error(result.error.message);
        }

        const refinedText = result.candidates[0].content.parts[0].text.trim();
        sendResponse({ success: true, data: refinedText });

    } catch (error) {
        console.error("Gemini API Error:", error);
        sendResponse({ success: false, error: "Gagal memproses AI. Cek koneksi atau API Key." });
    }
}
