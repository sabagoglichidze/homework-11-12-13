// ==========================================
// 📌 დავალება 11: ასაკის გამოანგარიშება
// ==========================================
function calculateAge() {
  const birthYear = Number(document.getElementById('birthYearInput').value);
  const currentYear = 2026;
  const resDiv = document.getElementById('res11');

  if (!birthYear || birthYear > currentYear || birthYear < 1900) {
    resDiv.textContent = "გთხოვთ მიუთითოთ ვალიდური წელი!";
    resDiv.style.color = "red";
    return;
  }

  const age = currentYear - birthYear;
  resDiv.style.color = "green";
  resDiv.textContent = `თქვენი ასაკია: ${age} წელი.`;
  
  // Console-შიც გამოტანა დავალების მოთხოვნისამებრ
  console.log(`დავალება 11 -> ასაკი: ${age}`);
}

// ==========================================
// 📌 დავალება 12: მართვის მოწმობის შემოწმება
// ==========================================
function checkDriverLicense() {
  const rawValue = document.getElementById('ageInput').value.trim();
  const age = Number(rawValue);
  const resDiv = document.getElementById('res12');

  let message = "";

  if (rawValue === "" || isNaN(age)) {
    message = "მითითებული ასაკი არასწორია!";
    resDiv.style.color = "red";
  } else if (age < 18) {
    message = "თქვენ არ შეგიძლიათ მართვის მოწმობის აღება";
    resDiv.style.color = "orange";
  } else {
    message = "თქვენ შეგიძლიათ მართვის მოწმობის აღება";
    resDiv.style.color = "green";
  }

  resDiv.textContent = message;
  
  // Console-შიც გამოტანა
  console.log(`დავალება 12 -> ${message}`);
}

// ==========================================
// 📌 დავალება 13: ტემპერატურის შემოწმება
// ==========================================
function checkWeather() {
  const rawValue = document.getElementById('tempInput').value.trim();
  const temp = Number(rawValue);
  const resDiv = document.getElementById('res13');

  if (rawValue === "" || isNaN(temp)) {
    resDiv.style.color = "red";
    resDiv.textContent = "გთხოვთ შეიყვანოთ რიცხვი!";
    return;
  }

  let message = "";
  resDiv.style.color = "#2c3e50";

  if (temp < 0) {
    message = "ყინავს!";
  } else if (temp >= 0 && temp <= 10) {
    message = "ძალიან ცივა";
  } else if (temp >= 11 && temp <= 20) {
    message = "ცივა";
  } else if (temp >= 21 && temp <= 30) {
    message = "თბილა";
  } else {
    message = "ცხელა!";
  }

  resDiv.textContent = message;
  
  // Console-შიც გამოტანა
  console.log(`დავალება 13 -> ${message}`);
}