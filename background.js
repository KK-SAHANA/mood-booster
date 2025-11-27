// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
    console.log("Mood Booster Extension Installed!");

    // Show a welcome notification
    chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: "Mood Booster",
        message: "Welcome! Click the extension to boost your mood 😊",
        priority: 1
    });
});

// Optional: you can add more background tasks here
