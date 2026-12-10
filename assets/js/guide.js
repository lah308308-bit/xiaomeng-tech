(() => {
  const searchBox = document.querySelector(".search-box");
  const query = document.getElementById("lang-query");
  const status = document.getElementById("lang-status");
  const groups = Array.from(document.querySelectorAll(".lang-group"), section => ({
    section,
    entries: Array.from(section.querySelectorAll("li"))
  }));
  const total = groups.reduce((sum, group) => sum + group.entries.length, 0);
  function updateLanguages() {
    const term = query.value.trim().toLocaleLowerCase();
    let shown = 0;
    for (const {section, entries} of groups) {
      let matches = 0;
      for (const entry of entries) {
        const label = entry.textContent + " " + (entry.dataset.alias || "");
        entry.hidden = !label.toLocaleLowerCase().includes(term);
        if (!entry.hidden) matches++;
      }
      section.hidden = matches === 0;
      shown += matches;
    }
    status.textContent = term
      ? (shown ? `找到 ${shown} 项` : "未找到匹配项，可更换关键词或联系商务团队。")
      : `共 ${total} 项`;
  }
  query.addEventListener("input", updateLanguages);
  searchBox.hidden = false;
  updateLanguages();

  const links = Array.from(document.querySelectorAll(".toc a"));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let pending = false;
  function markChapter() {
    pending = false;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const threshold = Math.min(170, window.innerHeight * .24);
    let current = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold || atEnd) current = index;
    });
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(markChapter);
    }
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  markChapter();
})();
