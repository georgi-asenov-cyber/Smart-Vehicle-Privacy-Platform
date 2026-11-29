// Author: Georgi Asenov 

const recommendations = [
  {
    title: "Clear Transparency",
    description: "Explain exactly what data is collected, why, and how it will be used in simple language."
  },
  {
    title: "Limit Data Collection",
    description: "Only collect the minimum information needed for services instead of broad, unnecessary data."
  },
  {
    title: "Set Retention Periods",
    description: "Define and publish clear time limits for how long user data will be stored."
  },
  {
    title: "Stronger Consent Options",
    description: "Give drivers real choice with clear opt-in and opt-out options that do not disable core functions."
  },
  {
    title: "Accessible Privacy Controls",
    description: "Provide easy-to-use dashboards where users can view, download, and delete their data."
  },
  {
    title: "Local Data Processing",
    description: "Keep more data processing inside the vehicle instead of constantly uploading to the cloud."
  },
  {
    title: "Secure by Design",
    description: "Use strong encryption and security standards to protect data in storage and during transfer."
  },
  {
    title: "No Hidden Sharing",
    description: "Disclose all third parties who may access driver data and for what purposes."
  },
  {
    title: "Respect Regional Laws",
    description: "Adapt data policies to meet the strongest privacy laws worldwide, not just minimum requirements."
  },
  {
    title: "Ethical Use Commitments",
    description: "Pledge not to sell sensitive driver data to advertisers, insurers, or brokers without explicit consent."
  },
  {
    title: "Rapid Breach Notifications",
    description: "Notify drivers quickly and clearly if a data breach occurs, with guidance on how to protect themselves."
  },
  {
    title: "Regular Privacy Audits",
    description: "Commit to independent audits that verify how data is handled and share results with the public."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  const burgerMenu = document.querySelector('.burger-menu');
  const navigation = document.querySelector('.navigation');
  const grid = document.getElementById('recommendation-grid');

  // Set current year
  yearSpan.textContent = new Date().getFullYear();

  // Burger menu toggle
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navigation.classList.toggle('active');
  });

  // Populate recommendations
  recommendations.forEach(rec => {
    const card = document.createElement('div');
    card.classList.add('recommendation-card');
    
    const title = document.createElement('h2');
    title.textContent = rec.title;
    
    const description = document.createElement('p');
    description.textContent = rec.description;
    
    card.appendChild(title);
    card.appendChild(description);
    grid.appendChild(card);
  });
});