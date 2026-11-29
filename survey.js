// Author: Georgi Asenov 


document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const burgerMenu = document.querySelector('.burger-menu');
    const navigation = document.querySelector('.navigation');
    const consentBox = document.getElementById('consentBox');
    const surveyFormContainer = document.getElementById('surveyFormContainer');
    const thankYouContainer = document.getElementById('thankYouContainer');
    const consentButton = document.getElementById('consentButton');
    const form = document.getElementById('surveyForm');

    // Set current year
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    } else {
        console.error('Year span element not found');
    }

    // Burger menu toggle
    if (burgerMenu && navigation) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navigation.classList.toggle('active');
        });
    } else {
        console.error('Burger menu or navigation not found');
    }

    // Consent handling
    if (consentButton && consentBox && surveyFormContainer) {
        consentButton.addEventListener('click', () => {
            console.log('Consent granted, transitioning to survey');
            // Animate consent box out
            consentBox.classList.add('hidden');
            setTimeout(() => {
                consentBox.style.display = 'none';
                // Show and animate survey form in
                surveyFormContainer.style.display = 'block';
                setTimeout(() => {
                    surveyFormContainer.classList.add('visible');
                }, 10); // Small delay for smooth transition
            }, 500); // Match CSS transition duration
        });
    } else {
        console.error('Consent elements not found');
    }

    // Update slider value display and color in real-time
    const sliders = ['tesla', 'gm', 'mercedes', 'bmw', 'toyota'];
    sliders.forEach(id => {
        const slider = document.getElementById(id);
        const output = document.getElementById(`${id}-value`);
        if (slider && output) {
            const updateSliderColor = () => {
                const value = parseInt(slider.value);
                let color, label;
                if (value === 1) {
                    color = '#008000'; // Dark green (Trust)
                    label = 'Trust';
                } else if (value === 2) {
                    color = '#ffffff'; // White (No Opinion)
                    label = 'No Opinion';
                } else if (value === 3) {
                    color = '#999900'; // Dark yellow (Medium Distrust)
                    label = 'Medium Distrust';
                } else if (value === 4) {
                    color = '#cc6600'; // Dark orange (High Distrust)
                    label = 'High Distrust';
                } else if (value === 5) {
                    color = '#990000'; // Dark red (Very High Distrust)
                    label = 'Very High Distrust';
                }
                slider.style.background = `linear-gradient(to right, ${color} ${(value - 1) * 25}%, #ccc ${(value - 1) * 25}%)`;
                slider.style.setProperty('--thumb-color', color);
                output.textContent = label;
            };
            slider.addEventListener('input', updateSliderColor);
            updateSliderColor(); // Initialize color and label
        } else {
            console.error(`Slider or output not found for ${id}`);
        }
    });

    // Handle form submission
    if (form && surveyFormContainer && thankYouContainer) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            console.log('Form submitted');
            const data = {
                tesla: document.getElementById('tesla').value,
                gm: document.getElementById('gm').value,
                mercedes: document.getElementById('mercedes').value,
                bmw: document.getElementById('bmw').value,
                toyota: document.getElementById('toyota').value
            };
            console.log('Saving data:', data);
            try {
                localStorage.setItem('surveyData', JSON.stringify(data));
                console.log('Data saved to localStorage');
                // Animate survey form out
                surveyFormContainer.classList.add('hidden');
                setTimeout(() => {
                    surveyFormContainer.style.display = 'none';
                    // Show and animate thank-you box in
                    thankYouContainer.style.display = 'block';
                    setTimeout(() => {
                        thankYouContainer.classList.add('visible');
                    }, 10); // Small delay for smooth transition
                }, 500); // Match CSS transition duration
            } catch (e) {
                console.error('Error saving to localStorage:', e);
                alert('Error saving data. Please try again.');
            }
        });
    } else {
        console.error('Form or container elements not found');
    }
});