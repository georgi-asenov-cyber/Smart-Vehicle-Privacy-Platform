// Author: Georgi Asenov 

// intel.js

document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  const burgerMenu = document.querySelector('.burger-menu');
  const navigation = document.querySelector('.navigation');
  const reportsList = document.getElementById('reports-list');

  // Set current year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Burger menu toggle
  if (burgerMenu && navigation) {
    burgerMenu.addEventListener('click', () => {
      burgerMenu.classList.toggle('active');
      navigation.classList.toggle('active');
    });
  }

  const raw = JSON.parse(localStorage.getItem('reports') || '[]');
  console.log('Retrieved reports from localStorage:', raw);

  // Canonicalize & de-dupe
  const normalize = s => (s || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const makeKey = r => [r.name, r.email, r.subject, r.message].map(normalize).join('|');

  const byKeyNewest = new Map();
  for (const r of raw) {
    const key = r.key || makeKey(r);
    const existing = byKeyNewest.get(key);
    if (!existing) {
      byKeyNewest.set(key, { ...r, key });
    } else {
      // keep the newest timestamp
      const newer = (new Date(r.timestamp) > new Date(existing.timestamp)) ? r : existing;
      byKeyNewest.set(key, { ...newer, key });
    }
  }

  // Build a clean, sorted array (newest first)
  const reports = Array.from(byKeyNewest.values()).sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  // Persist cleaned list back (so future loads are already de-duped)
  localStorage.setItem('reports', JSON.stringify(reports));

  // Render
  if (reportsList) {
    reportsList.innerHTML = '';
    if (reports.length === 0) {
      reportsList.innerHTML = '<p>No reports submitted yet.</p>';
    } else {
      reports.forEach((report, index) => {
        const reportElement = document.createElement('div');
        reportElement.classList.add('report-item');

        reportElement.innerHTML = `
          <p><strong>Subject:</strong> ${report.subject}</p>
          <p><strong>Message:</strong> ${report.message}</p>

          <div class="respond-box">
            <textarea placeholder="Write a response..." rows="3" aria-label="Response to report ${index + 1}"></textarea>
            <button class="respond-btn" type="button">Respond</button>
          </div>
        `;

        reportsList.appendChild(reportElement);
        console.log(`Rendered report ${index + 1}:`, { subject: report.subject, message: report.message });
      });

      console.log('Total reports rendered (de-duplicated):', reports.length);
    }
  }
});
