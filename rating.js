// Author: Georgi Asenov 

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const burgerMenu = document.querySelector('.burger-menu');
    const navigation = document.querySelector('.navigation');
    const pulsingImages = document.querySelectorAll('.pulsing-image');
    const expandableContents = document.querySelectorAll('.expandable-content');
    const expandableHeadings = document.querySelectorAll('.expandable-heading');

    // Set current year
    yearSpan.textContent = new Date().getFullYear();

    // Burger menu toggle
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navigation.classList.toggle('active');
    });

    // Expandable content toggle for each section
    pulsingImages.forEach((image, index) => {
        // Add animating class to all images initially
        image.classList.add('animating');
        image.addEventListener('click', () => {
            expandableContents[index].classList.toggle('active');
            expandableHeadings[index].classList.toggle('active');
            image.classList.toggle('animating');
        });
    });
});