// ====== Houses Data ======
const homes = [
  { name: "2BHK Compact House", budgetMin: 2500000, budgetMax: 3000000, image: "image12bhk.jpeg" },
  { name: "3BHK Family Home", budgetMin: 3500000, budgetMax: 4500000, image: "image23bhk.jpeg" },
  { name: "Modern Duplex", budgetMin: 5000000, budgetMax: 6000000, image: "image3dp.jpeg" },
  { name: "Affordable Single-Floor House", budgetMin: 1500000, budgetMax: 2000000, image: "image4sf.jpeg" },
  { name:"Small Efficient 3BHK House",budgetMin:2500000,budgetMax:3500000,image:"image13bhk.jpeg"},
  { name:"Simple 1000sqft House",budgetMin:1800000,budgetMax:2400000,image:"image1000sqft.jpeg"},
  {name:"Normal 15000sqft House",budgetMin:2000000, budgetMax:3000000,image:"image1500sqft.jpeg"}

];
function findHomes(event) {
  event.preventDefault(); // prevent refresh

  let budget = document.getElementById("budget").value;
  budget = parseInt(budget);

  let resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "<h3>🏠 Homes Near Your Budget</h3>";

  // filter homes within ±5 Lakhs
  let filtered = homes.filter(h => budget >= (h.budgetMin - 500000) && budget <= (h.budgetMax + 500000));

  if (filtered.length === 0) {
    resultsDiv.innerHTML += "<p>No homes found near your budget.</p>";
  } else {
    filtered.forEach(h => {
      resultsDiv.innerHTML += `
        <div class="card">
          <img src="${h.image}" alt="${h.name}">
          <h4>${h.name}</h4>
          <p>Budget Range: ₹${h.budgetMin.toLocaleString()} – ₹${h.budgetMax.toLocaleString()}</p>
        </div>
      `;
    });
  }
}


// ====== Show Details & Redirect ======
function showDetails(houseName) {
  const home = homes.find(h => h.name === houseName);
  if (!home) return;

  // Save to localStorage
  localStorage.setItem("selectedHouse", JSON.stringify(home));

  // Redirect
  window.location.href = "details.html";
}

// ====== Load Details in details.html ======
document.addEventListener("DOMContentLoaded", function () {
  const detailsDiv = document.getElementById("houseDetails");
  if (detailsDiv) {
    const savedHouse = localStorage.getItem("selectedHouse");
    if (savedHouse) {
      const house = JSON.parse(savedHouse);
      detailsDiv.innerHTML = `
        <h2>${house.name}</h2>
        <img src="${house.image}" alt="${house.name}" style="width:100%;max-height:80%;object-fit:cover;">
        <p><strong>Budget Range:</strong> ₹${house.budgetMin.toLocaleString()} – ₹${house.budgetMax.toLocaleString()}</p>
      `;
    } else {
      detailsDiv.innerHTML = "<p>No house selected.</p>";
    }
  }
});

// ====== Feedback Page ======
document.addEventListener("DOMContentLoaded", function () {
  const fbForm = document.getElementById("feedbackForm");
  if (fbForm) {
    fbForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("fbName").value;
      const email = document.getElementById("fbEmail").value;
      const comment = document.getElementById("fbComment").value;

      const savedHouse = localStorage.getItem("selectedHouse");
      let houseDetails = "";
      if (savedHouse) {
        const house = JSON.parse(savedHouse);
        houseDetails = `
          <h3>🏡 Your Chosen Design</h3>
          <p><b>${house.name}</b></p>
          <img src="${house.image}" alt="${house.name}" style="width:100%;max-height:200px;object-fit:cover;">
          <p><b>Budget Range:</b> ₹${house.budgetMin.toLocaleString()} – ₹${house.budgetMax.toLocaleString()}</p>
        `;
      } else {
        houseDetails = `<p>No design was selected yet.</p>`;
      }

      // Show feedback summary
      const resultDiv = document.getElementById("feedbackResult");
      resultDiv.innerHTML = `
        <h2>✅ Thank You for Your Feedback!</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Feedback:</b> ${comment}</p>
        ${houseDetails}
      `;
      resultDiv.style.display = "block";

      // Save feedback
      localStorage.setItem("userFeedback", JSON.stringify({ name, email, comment }));
    });
  }
});
