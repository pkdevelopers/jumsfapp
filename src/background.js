chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  if (message.action === "capture_screenshot") {
    try {
      const tab = await chrome.tabs.captureVisibleTab();
      const filename = `credit-${message.applicationId}-${Date.now()}.png`;

      const response = await fetch("http://localhost:8080/screenshot/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: tab,
          filename: filename,
          applicationId: message.applicationId
        })
      });

      if (response.ok) {
        sendResponse({ status: "ok" });
        if (sender.tab?.id) {
          chrome.tabs.remove(sender.tab.id);
        }
      } else {
        sendResponse({ status: "error" });
      }
    } catch (err) {
      console.error("Screenshot error:", err);
      sendResponse({ status: "error", message: err.message });
    }
    return true;
  }
});
