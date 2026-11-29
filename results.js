// Author: Georgi Asenov 

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('year');
    const burgerMenu = document.querySelector('.burger-menu');
    const navigation = document.querySelector('.navigation');
    const pulsingImages = document.querySelectorAll('.pulsing-image');
    const expandableContents = document.querySelectorAll('.expandable-content');
    const expandableHeadings = document.querySelectorAll('.expandable-heading');
    const ratingScores = document.querySelectorAll('.rating-score');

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

    // Expandable content and score toggle
    pulsingImages.forEach((image, index) => {
        image.classList.add('animating');
        image.addEventListener('click', () => {
            expandableContents[index].classList.toggle('active');
            expandableHeadings[index].classList.toggle('active');
            ratingScores[index].classList.toggle('active');
            ratingScores[index].classList.toggle('hidden');
            image.classList.toggle('animating');
        });
    });

    // Display survey results
    const surveyData = JSON.parse(localStorage.getItem('surveyData'));
    const valueToLabel = {
        '1': '1/5',
        '2': '2/5',
        '3': '3/5',
        '4': '4/5',
        '5': '5/5'
    };
    const valueToColor = {
        '1': '#008000', // Dark green (Trust)
        '2': '#ffffff', // White (No Opinion)
        '3': '#999900', // Dark yellow (Medium Distrust)
        '4': '#cc6600', // Dark orange (High Distrust)
        '5': '#990000'  // Dark red (Very High Distrust)
    };
    const manufacturers = ['tesla', 'gm', 'mercedes', 'bmw', 'toyota'];
    if (surveyData) {
        manufacturers.forEach((id, index) => {
            const scoreElement = document.getElementById(`${id}-score`);
            if (scoreElement) {
                const value = surveyData[id] || '3';
                scoreElement.textContent = `Trust Level: ${valueToLabel[value]}`;
                scoreElement.style.backgroundColor = valueToColor[value];
            } else {
                console.error(`Score element not found for ${id}`);
            }
        });
    } else {
        manufacturers.forEach((id, index) => {
            const scoreElement = document.getElementById(`${id}-score`);
            if (scoreElement) {
                scoreElement.textContent = 'Trust Level: No Data';
                scoreElement.style.backgroundColor = '#ccc'; // Fallback grey
            }
        });
    }
});