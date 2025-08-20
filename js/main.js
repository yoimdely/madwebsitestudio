document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get("sent") === "1") {
    document.getElementById("successMessage").style.display = "block";
  }
});