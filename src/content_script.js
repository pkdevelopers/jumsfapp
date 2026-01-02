const url = new URL(window.location.href);
const applicationId = url.searchParams.get("applicationId") || "UNKNOWN";

setTimeout(() => {
  chrome.runtime.sendMessage({
    action: "capture_screenshot",
    applicationId: applicationId
  });
}, 10000); // Wait 10 sec
