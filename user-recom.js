// Author: Georgi Asenov 

const recommendations = [
  {
    title: "Review Privacy Settings",
    description: "Check your car’s app and system settings and turn off data collection options where possible."
  },
  {
    title: "Limit App Connections",
    description: "Avoid syncing unnecessary apps or accounts to your vehicle to reduce data sharing."
  },
  {
    title: "Use Local Navigation",
    description: "Rely on phone-based or offline navigation instead of built-in systems that upload trip data."
  },
  {
    title: "Restrict Voice Assistants",
    description: "Turn off in-car voice assistants if you don’t need them, as they may record and store audio."
  },
  {
    title: "Be Cautious with Wi-Fi",
    description: "Disable automatic Wi-Fi connections to prevent your car from linking to insecure networks."
  },
  {
    title: "Check Consent Agreements",
    description: "Read data consent forms carefully and avoid enabling services that require excessive data access."
  },
  {
    title: "Request Your Data",
    description: "Exercise your GDPR rights by asking the manufacturer what data they hold about you."
  },
  {
    title: "Delete Old Accounts",
    description: "Close or delete unused manufacturer apps or connected accounts to reduce long-term data storage."
  },
  {
    title: "Update Software Wisely",
    description: "Install necessary security updates but review new permissions that may increase data collection."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  const burgerMenu = document.querySelector('.burger-menu');
  const navigation = document.querySelector('.navigation');
  const jsRecommendationGrid = document.getElementById('js-recommendation-grid');

  // Set current year
  yearSpan.textContent = new Date().getFullYear();

  // Burger menu toggle
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navigation.classList.toggle('active');
  });

  // Populate JavaScript recommendations
  recommendations.forEach(rec => {
    const card = document.createElement('div');
    card.classList.add('js-recommendation-card');
    
    const title = document.createElement('h2');
    title.textContent = rec.title;
    
    const description = document.createElement('p');
    description.textContent = rec.description;
    
    card.appendChild(title);
    card.appendChild(description);
    jsRecommendationGrid.appendChild(card);
  });
});