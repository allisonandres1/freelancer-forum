/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function freelancerGenerator() {
  const generator = {};
  const randomizer = Math.floor(Math.random() * 5);

  generator.name = NAMES[Math.floor(Math.random() * NAMES.length)];
  generator.occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  generator.rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return generator;
}

const freelancers = [];
for (let i = 0; i < NUM_FREELANCERS; i++) {
  freelancer.push(freelancerGenerator());
}

function averageRate() {
  let average = 0;
  for (let i = 0; i < NUM_FREELANCERS; i++) {
    total += freelancers[i].rate;
  }
  return total / freelancers.length;
}

function FreelancerCard(freelancer) {
  const card = document.createElement("div");
  card.classList.add("freelancer-card");

  const namer = document.createElement("h2");
  namer.innerText = freelancer.name;

  const jober = document.createElement("p");
  jober.innerText = `Occupation: ${freelancer.occupation}`;

  const rater = document.createElement("p");
  rater.innerText = `Rate: $${freelancer.rate}/hr`;

  card.append(namer, jober, rater);
  return card;
}

function FreelancerList(freelancers) {
  const container = document.createElement("div");

  for (let freelancer of freelancers) {
    container.append(FreelancerCard(freelancer));
  }

  return container;
}

function AverageRateDisplay(avgRate) {
  const container = document.createElement("div");
  container.classList.add("average-rate");

  container.innerText = `Average Freelancer Rate: $${avgRate.toFixed(2)}`;
  return container;
}

function renderApp() {
  const app = document.querySelector("#app");
  app.innerHTML = "";

  app.append(AverageRateDisplay(avgRate));

  app.append(FreelancerList(freelancers));
}

renderApp();
