document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-button");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      tabs.forEach(btn => btn.classList.remove("active"));
      contents.forEach(content => content.classList.remove("active"));


      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add("active");


      const firstSubTab = target?.querySelector(".sub-tab-button");
      if (firstSubTab) {

        target.querySelectorAll(".sub-tab-button").forEach(btn => btn.classList.remove("active"));
        target.querySelectorAll(".sub-tab-content").forEach(c => c.classList.remove("active"));


        firstSubTab.classList.add("active");
        const subTarget = document.getElementById(firstSubTab.dataset.subtab);
        if (subTarget) subTarget.classList.add("active");
      }
    });
  });


  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("sub-tab-button")) {
      const parent = e.target.closest(".sub-tabs-container");


      parent.querySelectorAll(".sub-tab-button").forEach(btn => btn.classList.remove("active"));
      parent.querySelectorAll(".sub-tab-content").forEach(c => c.classList.remove("active"));


      e.target.classList.add("active");
      const subTarget = document.getElementById(e.target.dataset.subtab);
      if (subTarget) subTarget.classList.add("active");
    }
  });
});
