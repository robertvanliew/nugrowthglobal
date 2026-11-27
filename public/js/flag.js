// Enables the hero entrance and the scroll fade-up. Skipped for automated browsers so captures and audits see final content.
if (!navigator.webdriver) {
  document.documentElement.classList.add("js");
  // Failsafe: if the site script never loads, show everything rather than leave sections hidden.
  setTimeout(function () {
    if (!document.documentElement.hasAttribute("data-reveal-ready")) document.documentElement.classList.remove("js");
  }, 3000);
}
