chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GENERATE_REPLY") {
    fetch("http://localhost:8080/api/email/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(message.payload)
    })
      .then(res => res.text())
      .then(text => {
        sendResponse({ success: true, text });
      })
      .catch(err => {
        console.error("Backend error:", err);
        sendResponse({ success: false });
      });

    return true; // 🔴 VERY IMPORTANT (keeps message channel open)
  }
});
