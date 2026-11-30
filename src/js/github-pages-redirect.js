var pageUrl = (window.location.hostname + window.location.pathname).toLowerCase();

if (
  pageUrl.includes("github") &&
  pageUrl.includes("experian-address-validation")
) {
  window.location.replace("https://demo.experianaperture.io/");
}
