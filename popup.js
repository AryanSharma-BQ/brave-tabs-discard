document.getElementById('discard-tabs').addEventListener('click', () => {
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach((tab) => {
        if (!tab.active) {
          chrome.tabs.discard(tab.id);
        }
      });
    });
  });
  