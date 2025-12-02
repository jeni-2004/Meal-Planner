

// // ---------------- API SETTINGS ----------------
// const API_KEY = "ae255a1b23344d0287eab44144f0775c";   
// // ---------------- CONFIG ----------------
// const API_URL_BASE = https://api.spoonacular.com/recipes/complexSearch?apiKey=ae255a1b23344d0287eab44144f0775c&cuisine=american,tex-mex,spanish&number=9&addRecipeInformation=true;

// // local fallback image (you uploaded)
// const FALLBACK_IMG = "/mnt/data/c9642c31-9259-4d1d-9c46-bd3de8343ddc.png";

// // activity multipliers
// const activityFactors = { Light: 1.375, Moderate: 1.55, Heavy: 1.725 };

// // DOM references (selecting by order to match your HTML structure)
// const heightInput = document.querySelectorAll("input[type='number']")[0];
// const weightInput = document.querySelectorAll("input[type='number']")[1];
// const ageInput = document.querySelectorAll("input[type='number']")[2];
// const genderSelect = document.querySelectorAll("select")[0];
// const activitySelect = document.querySelectorAll("select")[1];
// const generateBtn = document.querySelector(".generate-btn");
// const resultsWrap = document.getElementById("results");

// // ----- BMR with explicit female handling -----
// function calculateBMR(weight, height, age, gender) {
//   const base = 10 * weight + 6.25 * height - 5 * age;
//   if (gender === "Male") return base + 5;
//   if (gender === "Female") return base - 161;
//   return base;
// }

// function macroCalc(tdee) {
//   return {
//     carbs: (tdee * 0.50) / 4,
//     protein: (tdee * 0.20) / 4,
//     fat: (tdee * 0.30) / 9
//   };
// }

// function fmt(n, d = 2) { return Number(n).toFixed(d); }

// // ----- Build results HTML (Nutrients + Cards grid) -----
// function renderResults(nutrients, recipes) {
//   // nutrients: { tdee, carbs, protein, fat }
//   // recipes: array
//   const cardsHtml = (Array.isArray(recipes) ? recipes : []).map((r, idx) => {
//     // center card elevation when idx === 1 (middle)
//     const centerClass = idx === 1 ? "center-elevated" : "";
//     const img = r.image || FALLBACK_IMG;
//     const time = r.readyInMinutes ? ${r.readyInMinutes} : "N/A";
//     const title = r.title || "Untitled recipe";

//     return `
//       <div class="bg-white rounded-lg overflow-hidden shadow-sm ${centerClass}">
//         <img src="${img}" alt="${escapeHtml(title)}" class="w-full h-48 object-cover">
//         <div class="p-4">
//           <h3 class="text-lg font-medium mb-2">${escapeHtml(title)}</h3>
//           <p class="text-gray-500 mb-4">Preparation Time - ${escapeHtml(time)}</p>
//           <button data-url="${r.sourceUrl || r.spoonacularSourceUrl || '#'}"
//             class="get-recipe inline-block border border-emerald-200 text-emerald-700 px-3 py-2 rounded">
//             Get Recipe
//           </button>
//         </div>
//       </div>
//     `;
//   }).join("");

//   resultsWrap.innerHTML = `
//     <div class="text-center">
//       <h2 class="text-4xl font-semibold mb-3">Nutrients</h2>
//       <div class="flex flex-wrap justify-center gap-8 text-gray-700">
//         <div>Calories : <strong>${fmt(nutrients.tdee,2)}</strong></div>
//         <div>Carbohydrates : <strong>${fmt(nutrients.carbs,2)} g</strong></div>
//         <div>Fat : <strong>${fmt(nutrients.fat,2)} g</strong></div>
//         <div>Protein : <strong>${fmt(nutrients.protein,2)} g</strong></div>
//       </div>
//     </div>

//     <div class="mt-10 grid gap-8 md:grid-cols-3">
//       ${cardsHtml}
//     </div>
//   `;

//   // attach recipe click handlers
//   resultsWrap.querySelectorAll(".get-recipe").forEach(btn => {
//     btn.addEventListener("click", (e) => {
//       const url = e.currentTarget.getAttribute("data-url");
//       if (url && url !== "#") window.open(url, "_blank");
//       else alert("Recipe URL not available");
//     });
//   });

//   // smooth scroll
//   resultsWrap.scrollIntoView({ behavior: "smooth" });
// }

// // ----- Safe escape helper -----
// function escapeHtml(s) {
//   return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
//                         .replace(/"/g,"&quot;").replace(/'/g,"&#039;");
// }

// // ----- Fetch recipes (complexSearch returns data.results) -----
// async function fetchRecipes({query = "chicken", cuisine = "indian", number = 3} = {}) {
//   const url = ${API_URL_BASE}?apiKey=${API_KEY}&query=${encodeURIComponent(query)}&cuisine=${encodeURIComponent(cuisine)}&number=${number}&addRecipeInformation=true;
//   try {
//     const res = await fetch(url);
//     if (!res.ok) {
//       throw new Error(API ${res.status});
//     }
//     const data = await res.json();
//     return Array.isArray(data.results) ? data.results : [];
//   } catch (err) {
//     console.error("fetchRecipes error", err);
//     return [];
//   }
// }

// // ----- Main action -----
// generateBtn.addEventListener("click", async () => {
//   const height = parseFloat(heightInput.value);
//   const weight = parseFloat(weightInput.value);
//   const age = parseFloat(ageInput.value);
//   const gender = genderSelect.value;
//   const activity = activitySelect.value;

//   if (!height || !weight || !age) {
//     alert("Please enter valid height, weight and age.");
//     return;
//   }

//   const bmr = calculateBMR(weight, height, age, gender);
//   const tdee = bmr * (activityFactors[activity] || 1.375);
//   const macros = macroCalc(tdee);

//   // show placeholder while loading recipes
//   resultsWrap.innerHTML = <p class="text-center text-gray-500 mt-8">Loading recipes…</p>;

//   // fetch 3 recipes (you can change query/cuisine)
//   const recipes = await fetchRecipes({ query: "chicken", cuisine: "indian", number: 3 });

//   renderResults({
//     tdee, carbs: macros.carbs, protein: macros.protein, fat: macros.fat
//   }, recipes);
// });