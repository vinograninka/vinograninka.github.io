/* ============================================================
   Логика сайта: рисует карточки проектов из файла projects.js.
   Обычно этот файл трогать НЕ нужно — все проекты в projects.js.
   ============================================================ */

(function () {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  // Экранируем текст, чтобы спецсимволы не ломали разметку.
  function esc(text) {
    const d = document.createElement("div");
    d.textContent = text == null ? "" : String(text);
    return d.innerHTML;
  }

  // Если проектов пока нет — показываем дружелюбную заглушку.
  if (!Array.isArray(projects) || projects.length === 0) {
    grid.innerHTML =
      '<div class="project-card placeholder">Скоро здесь появится<br>первый проект</div>' +
      '<div class="project-card placeholder" aria-hidden="true">+</div>';
    return;
  }

  // Иначе — рисуем карточку для каждого проекта.
  grid.innerHTML = projects
    .map(function (p) {
      const emoji = p.emoji ? '<div class="project-emoji">' + esc(p.emoji) + "</div>" : "";
      const link = p.link
        ? '<a class="project-link" href="' + esc(p.link) +
          '" target="_blank" rel="noopener">' + esc(p.linkText || "Открыть") + "</a>"
        : "";
      return (
        '<article class="project-card">' +
        emoji +
        '<div class="project-name">' + esc(p.name) + "</div>" +
        '<div class="project-desc">' + esc(p.desc) + "</div>" +
        link +
        "</article>"
      );
    })
    .join("");
})();
