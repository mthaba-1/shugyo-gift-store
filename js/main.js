const year = document.getElementById("year");
if (year) {
  const thisYear = new Date().getFullYear();
  year.dateTime = String(thisYear);
  year.textContent = String(thisYear);
}
