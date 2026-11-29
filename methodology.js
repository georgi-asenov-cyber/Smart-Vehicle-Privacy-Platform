// Author: Georgi Asenov 

// methodology.js

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const burgerMenu = document.querySelector('.burger-menu');
    const navigation = document.querySelector('.navigation');
    const buttons = document.querySelectorAll('.section-button');

    // Set current year
    yearSpan.textContent = new Date().getFullYear();

    // Burger menu toggle
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navigation.classList.toggle('active');
    });

    // Button click handler for the second section
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Learn more about this section!');
            // Replace with actual functionality if needed
        });
    });
});