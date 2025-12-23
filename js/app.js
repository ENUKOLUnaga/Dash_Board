// NAVIGATION
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".spa-section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    sections.forEach(s => s.classList.add("d-none"));
    document.getElementById(link.dataset.section).classList.remove("d-none");
  });
});

// MOBILE SIDEBAR TOGGLE
sidebarToggle.onclick = () => sidebar.classList.toggle("show");

// DATA
const orders = [
  { id: 1, customer: "Ravi", date: "2024-04-10", amount: 1200, status: "Pending" },
  { id: 2, customer: "Anita", date: "2024-04-12", amount: 800, status: "Shipped" },
  { id: 3, customer: "Kiran", date: "2024-04-08", amount: 1500, status: "Cancelled" },
  { id: 4, customer: "Suman", date: "2024-04-11", amount: 600, status: "Pending" },
  { id: 5, customer: "Arjun", date: "2024-04-09", amount: 950, status: "Shipped" }
];

// STATE
let currencySymbol = localStorage.getItem("currency") || "₹";
let currentSortKey = localStorage.getItem("sortKey") || "";
let sortDirection = localStorage.getItem("sortDirection") || "asc";

// DASHBOARD
function updateDashboard() {
  totalOrders.innerText = orders.length;
  pendingOrders.innerText = orders.filter(o => o.status === "Pending").length;
  shippedOrders.innerText = orders.filter(o => o.status === "Shipped").length;
  cancelledOrders.innerText = orders.filter(o => o.status === "Cancelled").length;
  totalRevenue.innerText = currencySymbol + orders.reduce((s,o)=>s+o.amount,0);
}

// TABLE
function renderOrders(data) {
  ordersTableBody.innerHTML = data.map(o => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td>${currencySymbol}${o.amount}</td>
      <td><span class="status-badge ${o.status.toLowerCase()}">${o.status}</span></td>
    </tr>`).join("");
}

// FILTER + SORT
function applyFiltersAndSort() {
  let data = orders.filter(o =>
    o.customer.toLowerCase().includes(searchInput.value.toLowerCase()) &&
    (statusFilter.value === "All" || o.status === statusFilter.value)
  );

  if (currentSortKey) {
    data.sort((a,b)=>{
      let x = currentSortKey==="date"?new Date(a.date):a[currentSortKey];
      let y = currentSortKey==="date"?new Date(b.date):b[currentSortKey];
      return sortDirection==="asc"?x>y?1:-1:x<y?1:-1;
    });
  }
  renderOrders(data);
}

// SETTINGS
function loadSettings() {
  const theme = localStorage.getItem("theme") || "light";
  document.body.classList.toggle("dark-mode", theme === "dark");
  themeSelect.value = theme;
  currencySelect.value = currencySymbol;
}

saveSettingsBtn.onclick = () => {
  const theme = themeSelect.value;
  currencySymbol = currencySelect.value;

  localStorage.setItem("theme", theme);
  localStorage.setItem("currency", currencySymbol);

  document.body.classList.toggle("dark-mode", theme === "dark");

  updateDashboard();
  applyFiltersAndSort();
};

resetSettingsBtn.onclick = () => {
  localStorage.clear();
  location.reload();
};

// EVENTS
searchInput.oninput = applyFiltersAndSort;
statusFilter.onchange = applyFiltersAndSort;

// SORT
document.querySelectorAll(".sortable").forEach(h=>{
  h.onclick = () => {
    currentSortKey===h.dataset.key
      ? sortDirection=sortDirection==="asc"?"desc":"asc"
      : (currentSortKey=h.dataset.key, sortDirection="asc");
    localStorage.setItem("sortKey",currentSortKey);
    localStorage.setItem("sortDirection",sortDirection);
    applyFiltersAndSort();
  };
});

// INIT
loadSettings();
updateDashboard();
applyFiltersAndSort();