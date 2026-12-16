async function handleBrowserShortcut(browserType) {
  const matchesCurrentBrowser =
    (browserType === "chrome" && isChromeBrowser) ||
    (browserType === "samsung" && isSamsungBrowser);

  if (matchesCurrentBrowser && deferredPrompt) {
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    await promptEvent.prompt();
    const result = await promptEvent.userChoice;
    if (result && result.outcome === "accepted") {
      window.location.replace(TARGET_URL);
    }
    return;
  }
  showGuide(browserType);
}
