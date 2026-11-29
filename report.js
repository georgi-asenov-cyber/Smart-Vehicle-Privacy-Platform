// Author: Georgi Asenov 

// report.js

document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  const burgerMenu = document.querySelector('.burger-menu');
  const navigation = document.querySelector('.navigation');
  const contactForm = document.getElementById('contact-form');
  const sendReportButton = document.getElementById('send-report');

  // Ensure this button doesn't trigger a native submit as well
  if (sendReportButton && sendReportButton.type !== 'button') {
    sendReportButton.type = 'button';
  }

  // Set current year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Burger menu toggle
  if (burgerMenu && navigation) {
    burgerMenu.addEventListener('click', () => {
      burgerMenu.classList.toggle('active');
      navigation.classList.toggle('active');
    });
  }

  // Build a stable, content-based key (ignores case and extra spaces)
  const makeKey = ({ name, email, subject, message }) =>
    [name, email, subject, message]
      .map(s => (s || '').trim().toLowerCase().replace(/\s+/g, ' '))
      .join('|');

  // Save + dedupe by key
  const saveToLocalStorage = (name, email, subject, message, timestamp) => {
    const reports = JSON.parse(localStorage.getItem('reports') || '[]');

    const key = makeKey({ name, email, subject, message });
    const alreadyExists = reports.some(r => (r.key || makeKey(r)) === key);

    if (!alreadyExists) {
      reports.push({ name, email, subject, message, timestamp, key });
      localStorage.setItem('reports', JSON.stringify(reports));
      console.log('Saved to localStorage:', { subject, message, timestamp, totalReports: reports.length });
    } else {
      console.log('Duplicate skipped (by key):', { subject, message });
    }
  };

  // Debounce helper
  const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  };

  // Form submission handling (Formspree)
  const handleSubmission = async () => {
    if (!sendReportButton) return;
    sendReportButton.disabled = true;

    const name = document.getElementById('name')?.value || '';
    const email = document.getElementById('email')?.value || '';
    const subject = document.getElementById('subject')?.value || '';
    const message = document.getElementById('description')?.value || '';
    const timestamp = new Date().toISOString();

    if (name && email && subject && message) {
      try {
        console.log('Sending to Formspree:', { name, email, subject, message, timestamp });     //Formspree, 2025. Custom Forms with No Server Code | Formspree [online]. formspree.io. Available from: https://formspree.io/.
        const response = await fetch('https://formspree.io/f/mkgvjqze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ name, email, subject, message })
        });

        if (response.ok) {
          alert('Report submitted successfully!');
          saveToLocalStorage(name, email, subject, message, timestamp);
          contactForm?.reset();
        } else {
          alert('Error submitting. Please try again.');
          console.error('Formspree submission failed:', response.status);
        }
      } catch (error) {
        console.error('Formspree error:', error);
        alert('Error submitting. Please try again.');
      }
    } else {
      alert('Please fill out all fields.');
    }

    sendReportButton.disabled = false;
  };

  // Prefer handling the button click; if you also handle form submit elsewhere, add e.preventDefault() there.
  const debouncedSubmit = debounce(handleSubmission, 1200);
  sendReportButton?.addEventListener('click', debouncedSubmit);

  // (Optional) If you also listen to form 'submit' elsewhere, uncomment:
  // contactForm?.addEventListener('submit', (e) => { e.preventDefault(); debouncedSubmit(); });
});
