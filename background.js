chrome.action.onClicked.addListener((tab) => {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        if (!tab.active) {
          // Simulate clicking the proactive discard button
          chrome.tabs.discard(tab.id);
        }
      });
    });
  });
  