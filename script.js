function changeTab() {
  const tabContent = document.querySelectorAll(".tab-content");
  tabContent.forEach((content) => {
    content.style.display = "none";
  });

  const activeTab = document.querySelector(".tab.active");  
  if (activeTab) {
    activeTab.classList.remove("active");
  } 
  const clickedTab = event.target;
  clickedTab.classList.add("active");
  const tabId = clickedTab.getAttribute("data-tab");
  const activeContent = document.getElementById(tabId);
  activeContent.style.display = "block";
}