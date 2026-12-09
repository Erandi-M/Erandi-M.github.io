/* assets/js/lastmod.js — add <script src="assets/js/lastmod.js"></script> before </body> */
(function () {
  const el = document.getElementById('lastmod');
  if (!el) return;
  fetch('https://api.github.com/repos/Erandi-M/Erandi-M.github.io/commits?per_page=1')
    .then((r) => r.json())
    .then((data) => {
      if (!Array.isArray(data) || !data[0]) return;
      const d = new Date(data[0].commit.committer.date);
      const lang = document.body.getAttribute('data-lang') || 'es';
      const prefix = lang === 'es' ? 'Última actualización' : 'Last updated';
      el.textContent = prefix + ': ' + d.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
      });
    })
    .catch(() => {}); // silent fail — never break the page
})();