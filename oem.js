// Author: Georgi Asenov 

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const burgerMenu = document.querySelector('.burger-menu');
    const navigation = document.querySelector('.navigation');
    
    // Set current year
    yearSpan.textContent = new Date().getFullYear();

    // Burger menu toggle
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navigation.classList.toggle('active');
    });
});