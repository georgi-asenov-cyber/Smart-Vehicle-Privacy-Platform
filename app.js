// Author: Georgi Asenov 

// app.js

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const sliderContainer = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slide');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    let currentSlide = 0;

    // Set current year
    yearSpan.textContent = new Date().getFullYear();

    // Slider functionality
    function showSlide(index) {
        sliderContainer.style.transform = `translateX(-${index * 100}%)`;
        slides.forEach((slide, i) => {
            slide.style.visibility = i === index ? 'visible' : 'hidden'; // Only show current slide
        });
    }

    leftArrow.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    rightArrow.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    // Initialize first slide
    showSlide(currentSlide);
});