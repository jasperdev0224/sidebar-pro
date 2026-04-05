const sidebar = document.querySelector(".sidebar");
const closeBtn = document.getElementById("closeBtn");
const menuBtn = document.getElementById("menuBtn");

if(localStorage.getItem("sidebarOpen") ===  "true") {
sidebar.classList.add("open");
content.classList.add("shift");
console.log("Sidebar restored as open");

}

menuBtn.addEventListener("click", () => {
   sidebar.classList.add("show-sidebar");


closeBtn.addEventListener("click", () => {
sidebar.classList.remove("show-sidebar");
});

const isOpen = sidebar.classList.contains("open");
localStorage.setItem("sidebarOpen", isOpen);

console.log("sidebarOpen:", isOpen);
});
