const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const menuBtn = document.getElementById("menuBtn");

if(localStorage.getItem("sidebarOpen") ===  "true") {
sidebar.classList.add("open");
content.classList.add("shift");
console.log("Sidebar restored as open");

}

menuBtn.addEventListener("click", () => {
   sidebar.classList.toggle("open");
content.classList.toggle("shift");


const isOpen = sidebar.classList.contains("open");
localStorage.setItem("sidebarOpen", isOpen);

console.log("sidebarOpen:", isOpen);
});
