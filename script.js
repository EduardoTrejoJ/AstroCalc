
// Star Temperature Calculator

const homePage = document.getElementById("home-page");
const stellarPage = document.getElementById("stellar-page");

const stellarButton = document.getElementById("stellar-btn");
const backButton = document.getElementById("stellar-back-btn");

const temperatureButton = document.getElementById("temperature-mode");
const wavelengthButton = document.getElementById("wavelength-mode");

const addStarButton = document.getElementById("add-star-btn");
const removeStarButton = document.getElementById("remove-star-btn");

const star1Input = document.getElementById("star1-input");
const star2Input = document.getElementById("star2-input");

const star1Label = document.getElementById("star1-label");
const star2Label = document.getElementById("star2-label");

const star1Result = document.getElementById("star1-result");
const star2Result = document.getElementById("star2-result");

const star2Card = document.getElementById("star2-card");

const calculateButton = document.getElementById("stellar-calculate-btn");
const resetButton = document.getElementById("stellar-reset-btn");

const comparisonResult = document.getElementById("stellar-comparison");

let mode = "temperature";
let comparingStars = false;


// Open calculator

stellarButton.addEventListener("click", function() {
    homePage.hidden = true;
    stellarPage.hidden = false;

    document.body.classList.add("stellar-background");

    window.scrollTo(0, 0);
});


// Return to homepage

backButton.addEventListener("click", function() {
    stellarPage.hidden = true;
    homePage.hidden = false;

    document.body.classList.remove("stellar-background");

    window.scrollTo(0, 0);
});


// Clear previous results

function clearResults() {
    star1Result.textContent = "";
    star2Result.textContent = "";

    comparisonResult.textContent = "";
    comparisonResult.hidden = true;
}


// Update calculate button

function updateCalculateButton() {

    if (comparingStars) {
        calculateButton.textContent = "Compare Stars";
    }

    else if (mode === "temperature") {
        calculateButton.textContent = "Calculate Temperature";
    }

    else {
        calculateButton.textContent = "Calculate Peak Wavelength";
    }
}


// Find Temperature mode

temperatureButton.addEventListener("click", function() {

    mode = "temperature";

    temperatureButton.classList.add("active-mode");
    wavelengthButton.classList.remove("active-mode");

    star1Label.textContent = "Peak Wavelength (nm)";
    star2Label.textContent = "Peak Wavelength (nm)";

    star1Input.placeholder = "Enter wavelength";
    star2Input.placeholder = "Enter wavelength";

    star1Input.value = "";
    star2Input.value = "";

    clearResults();
    updateCalculateButton();
});


// Find Peak Wavelength mode

wavelengthButton.addEventListener("click", function() {

    mode = "wavelength";

    wavelengthButton.classList.add("active-mode");
    temperatureButton.classList.remove("active-mode");

    star1Label.textContent = "Temperature (K)";
    star2Label.textContent = "Temperature (K)";

    star1Input.placeholder = "Enter temperature";
    star2Input.placeholder = "Enter temperature";


    star1Input.value = "";
    star2Input.value = "";

    clearResults();
    updateCalculateButton();
});


// Add a second star

addStarButton.addEventListener("click", function() {

    comparingStars = true;

    star2Card.hidden = false;
    addStarButton.hidden = true;

    clearResults();
    updateCalculateButton();
});


// Remove the second star

removeStarButton.addEventListener("click", function() {

    comparingStars = false;

    star2Card.hidden = true;
    addStarButton.hidden = false;

    star2Input.value = "";

    clearResults();
    updateCalculateButton();
});


// Wien's Law calculation

function calculateWien(value) {

    const b = 2.897e-3;

    if (mode === "temperature") {

        // Convert nanometers to meters

        const wavelength = value * 1e-9;

        return b / wavelength;
    }

    else {

        // Calculate wavelength in meters

        const wavelength = b / value;

        // Convert meters to nanometers

        return wavelength * 1e9;
    }
}


// Calculate and compare results

calculateButton.addEventListener("click", function() {

    clearResults();

    const value1 = Number(star1Input.value);
    const value2 = Number(star2Input.value);

    // Check for invalid inputs

    if (!Number.isFinite(value1) || value1 <= 0) {
        star1Result.textContent = "Enter a positive number.";
        return;
    }

    if (comparingStars &&
        (!Number.isFinite(value2) || value2 <= 0)) {

        star2Result.textContent = "Enter a positive number.";
        return;
    }

    let unit;

    if (mode === "temperature") {
        unit = " K";
    }

    else {
        unit = " nm";
    }

    // Calculate the first star

    const result1 = calculateWien(value1);

    if (!Number.isFinite(result1) || result1 <= 0) {
        star1Result.textContent = "Value is outside the calculation range.";
        return;
    }

    star1Result.textContent = "Answer: "+result1.toFixed(2) + unit;


    // Calculate and compare the second star

    if (comparingStars) {

        const result2 = calculateWien(value2);

        if (!Number.isFinite(result2) || result2 <= 0) {
            star2Result.textContent = "Value is outside the calculation range.";
            return;
        }

        star2Result.textContent = "Answer: "+result2.toFixed(2) + unit;

        const largerResult = Math.max(result1, result2);
        const smallerResult = Math.min(result1, result2);

        const ratio = largerResult / smallerResult;

        let largerStar;
        let smallerStar;

        if (result1 > result2) {
            largerStar = "Star 1";
            smallerStar = "Star 2";
        }

        else {
            largerStar = "Star 2";
            smallerStar = "Star 1";
        }

        comparisonResult.hidden = false;

        if (result1 === result2) {

            comparisonResult.textContent =
                "Both stars have the same calculated value.";
        }

        else if (mode === "temperature") {

            comparisonResult.textContent =
                largerStar + " has " + ratio.toFixed(2) +
                " times the surface temperature of " +
                smallerStar + ".";
        }

        else {

            comparisonResult.textContent =
                largerStar + " has a peak wavelength " +
                ratio.toFixed(2) + " times as long as " +
                smallerStar + ".";
        }
    }
});


// Clear results when inputs change

star1Input.addEventListener("input", clearResults);
star2Input.addEventListener("input", clearResults);


// Reset calculator

resetButton.addEventListener("click", function() {

    star1Input.value = "";
    star2Input.value = "";

    clearResults();
});


// Telescope Diffraction Calculator

const telescopePage = document.getElementById("telescope-page");

const telescopeButton = document.getElementById("telescope-btn");
const telescopeBackButton = document.getElementById("telescope-back-btn");

const addTelescopeButton = document.getElementById("add-telescope-btn");
const removeTelescopeButton = document.getElementById("remove-telescope-btn");

const telescope2Card = document.getElementById("telescope2-card");

const diameter1 = document.getElementById("diameter1");
const diameter2 = document.getElementById("diameter2");

const wavelength1 = document.getElementById("wavelength1");
const wavelength2 = document.getElementById("wavelength2");

const wavelengthUnit1 = document.getElementById("wavelength-unit1");
const wavelengthUnit2 = document.getElementById("wavelength-unit2");

const telescope1Result = document.getElementById("telescope1-result");
const telescope2Result = document.getElementById("telescope2-result");

const telescopeCalculateButton = document.getElementById("telescope-calculate-btn");
const telescopeResetButton = document.getElementById("telescope-reset-btn");

const telescopeComparison = document.getElementById("telescope-comparison");

let comparingTelescopes = false;


// Open telescope calculator

telescopeButton.addEventListener("click", function() {

    homePage.hidden = true;
    telescopePage.hidden = false;

    document.body.classList.add("telescope-background");

    window.scrollTo(0, 0);
});


// Return to homepage

telescopeBackButton.addEventListener("click", function() {

    telescopePage.hidden = true;
    homePage.hidden = false;

    document.body.classList.remove("telescope-background");

    window.scrollTo(0, 0);
});


// Clear previous results

function clearTelescopeResults() {

    telescope1Result.textContent = "";
    telescope2Result.textContent = "";

    telescopeComparison.textContent = "";
    telescopeComparison.hidden = true;
}


// Add a second telescope

addTelescopeButton.addEventListener("click", function() {

    comparingTelescopes = true;

    telescope2Card.hidden = false;
    addTelescopeButton.hidden = true;

    telescopeCalculateButton.textContent = "Compare Telescopes";

    clearTelescopeResults();
});


// Remove the second telescope

removeTelescopeButton.addEventListener("click", function() {

    comparingTelescopes = false;

    telescope2Card.hidden = true;
    addTelescopeButton.hidden = false;

    diameter2.value = "";
    wavelength2.value = "";
    wavelengthUnit2.value = "nm";

    telescopeCalculateButton.textContent = "Calculate Diffraction Limit";

    clearTelescopeResults();
});


// Convert wavelength to meters

function convertWavelength(value, unit) {

    if (unit === "nm") {
        return value * 1e-9;
    }

    else if (unit === "cm") {
        return value * 1e-2;
    }

    else {
        return value;
    }
}


// Diffraction limit calculation

function calculateDiffraction(diameter, wavelength, unit) {

    const wavelengthMeters = convertWavelength(wavelength, unit);

    return (1.22 * wavelengthMeters) / diameter;
}


// Calculate and compare telescopes

telescopeCalculateButton.addEventListener("click", function() {

    clearTelescopeResults();

    const d1 = Number(diameter1.value);
    const w1 = Number(wavelength1.value);

    const d2 = Number(diameter2.value);
    const w2 = Number(wavelength2.value);


    // Check for invalid inputs

    if (!Number.isFinite(d1) || !Number.isFinite(w1) ||
        d1 <= 0 || w1 <= 0) {

        telescope1Result.textContent =
            "Enter positive values for diameter and wavelength.";

        return;
    }

    if (comparingTelescopes &&
        (!Number.isFinite(d2) || !Number.isFinite(w2) ||
         d2 <= 0 || w2 <= 0)) {

        telescope2Result.textContent =
            "Enter positive values for diameter and wavelength.";

        return;
    }


    // Calculate Telescope 1

    const result1 = calculateDiffraction(
        d1, w1, wavelengthUnit1.value
    );

    if (!Number.isFinite(result1) || result1 <= 0) {

        telescope1Result.textContent =
            "Value is outside the calculation range.";

        return;
    }

    telescope1Result.textContent =
        "Answer: " + result1.toExponential(3) + " rad";


    // Calculate Telescope 2

    if (comparingTelescopes) {

        const result2 = calculateDiffraction(
            d2, w2, wavelengthUnit2.value
        );

        if (!Number.isFinite(result2) || result2 <= 0) {

            telescope2Result.textContent =
                "Value is outside the calculation range.";

            return;
        }

        telescope2Result.textContent =
            "Answer: " + result2.toExponential(3) + " rad";


        // Compare diffraction limits

        const largerResult = Math.max(result1, result2);
        const smallerResult = Math.min(result1, result2);

        const ratio = largerResult / smallerResult;

        telescopeComparison.hidden = false;

        if (Math.abs(result1 - result2) <= largerResult * 1e-12) {

            telescopeComparison.textContent =
                "Both telescopes have the same diffraction limit.";
        }

        else if (result1 < result2) {

            telescopeComparison.textContent =
                "Telescope 1 has a " + ratio.toFixed(2) +
                " times smaller diffraction limit than Telescope 2 " 
        }

        else {

            telescopeComparison.textContent =
                "Telescope 2 has a " + ratio.toFixed(2) +
                " times smaller diffraction limit than Telescope 1 "
        }
    }
});


// Clear results when inputs or units change

diameter1.addEventListener("input", clearTelescopeResults);
diameter2.addEventListener("input", clearTelescopeResults);

wavelength1.addEventListener("input", clearTelescopeResults);
wavelength2.addEventListener("input", clearTelescopeResults);

wavelengthUnit1.addEventListener("change", clearTelescopeResults);
wavelengthUnit2.addEventListener("change", clearTelescopeResults);


// Reset calculator

telescopeResetButton.addEventListener("click", function() {

    diameter1.value = "";
    diameter2.value = "";

    wavelength1.value = "";
    wavelength2.value = "";

    wavelengthUnit1.value = "nm";
    wavelengthUnit2.value = "nm";

    clearTelescopeResults();
});


// Doppler Shift Calculator

const dopplerPage = document.getElementById("doppler-page");

const dopplerButton = document.getElementById("doppler-btn");
const dopplerBackButton = document.getElementById("doppler-back-btn");

const emittedWavelength = document.getElementById("emitted-wavelength");
const observedWavelength = document.getElementById("observed-wavelength");

const dopplerShiftResult = document.getElementById("doppler-shift-result");
const dopplerVelocityResult = document.getElementById("doppler-velocity-result");

const dopplerDirection = document.getElementById("doppler-direction");

const dopplerCalculateButton = document.getElementById("doppler-calculate-btn");
const dopplerResetButton = document.getElementById("doppler-reset-btn");


// Open Doppler calculator

dopplerButton.addEventListener("click", function() {

    homePage.hidden = true;
    dopplerPage.hidden = false;

    document.body.classList.add("doppler-background");

    window.scrollTo(0, 0);
});


// Return to homepage

dopplerBackButton.addEventListener("click", function() {

    dopplerPage.hidden = true;
    homePage.hidden = false;

    document.body.classList.remove("doppler-background");

    window.scrollTo(0, 0);
});


// Clear previous results

function clearDopplerResults() {

    dopplerShiftResult.textContent = "";
    dopplerVelocityResult.textContent = "";

    dopplerDirection.textContent = "";
    dopplerDirection.className = "";

}


// Calculate Doppler shift and velocity

dopplerCalculateButton.addEventListener("click", function() {

    clearDopplerResults();

    const emitted = Number(emittedWavelength.value);
    const observed = Number(observedWavelength.value);


    // Check for invalid inputs

    if (!Number.isFinite(emitted) ||
        !Number.isFinite(observed) ||
        emitted <= 0 || observed <= 0) {

        dopplerShiftResult.textContent =
            "Enter positive values for both wavelengths.";

        return;
    }


    // Speed of light in meters per second

    const c = 3e8;


    // Calculate Doppler shift

    const z = (observed - emitted) / emitted;


    // Estimate radial velocity

    const velocity = z * c;

    if (!Number.isFinite(z) || !Number.isFinite(velocity)) {

        dopplerShiftResult.textContent =
            "Values are outside the calculation range.";

        return;
    }


    // Display answers

    dopplerShiftResult.textContent =
        "Answer (Doppler Shift): " + z.toExponential(4);

    dopplerVelocityResult.textContent =
        "Answer (Velocity Estimate): " +
        velocity.toLocaleString("en-US", {
            maximumFractionDigits: 2
        }) + " m/s";


    // Determine direction of motion

    if (z < 0) {

        dopplerDirection.textContent =
            "Blueshift: Moving toward us";

        dopplerDirection.className = "blueshift";
    }

    else if (z > 0) {

        dopplerDirection.textContent =
            "Redshift: Moving away from us";

        dopplerDirection.className = "redshift";
    }

    else {

        dopplerDirection.textContent =
            "No measured wavelength shift";

        dopplerDirection.className = "no-shift";
    }


});


// Clear results when inputs change

emittedWavelength.addEventListener("input", clearDopplerResults);

observedWavelength.addEventListener("input", clearDopplerResults);


// Reset calculator

dopplerResetButton.addEventListener("click", function() {

    emittedWavelength.value = "";
    observedWavelength.value = "";

    clearDopplerResults();
});



// Planet Orbits Calculator

const orbitPage = document.getElementById("orbit-page");

const orbitButton = document.getElementById("orbit-btn");
const orbitBackButton = document.getElementById("orbit-back-btn");

const periapsisInput = document.getElementById("periapsis");
const apoapsisInput = document.getElementById("apoapsis");

const eccentricityResult = document.getElementById("eccentricity-result");
const speedRatioResult = document.getElementById("speed-ratio-result");

const orbitExplanation = document.getElementById("orbit-explanation");

const orbitCalculateButton = document.getElementById("orbit-calculate-btn");
const orbitResetButton = document.getElementById("orbit-reset-btn");


// Open orbit calculator

orbitButton.addEventListener("click", function() {

    homePage.hidden = true;
    orbitPage.hidden = false;

    document.body.classList.add("orbit-background");

    window.scrollTo(0, 0);
});


// Return to homepage

orbitBackButton.addEventListener("click", function() {

    orbitPage.hidden = true;
    homePage.hidden = false;

    document.body.classList.remove("orbit-background");

    window.scrollTo(0, 0);
});


// Clear previous results

function clearOrbitResults() {

    eccentricityResult.textContent = "";
    speedRatioResult.textContent = "";
    orbitExplanation.textContent = "";
}


// Calculate orbital properties

orbitCalculateButton.addEventListener("click", function() {

    clearOrbitResults();

    const rp = Number(periapsisInput.value);
    const ra = Number(apoapsisInput.value);


    // Check for invalid inputs

    if (!Number.isFinite(rp) || !Number.isFinite(ra) ||
        rp <= 0 || ra <= 0) {

        eccentricityResult.textContent =
            "Enter positive values for both distances.";

        return;
    }

    if (ra < rp) {

        eccentricityResult.textContent =
            "The farthest distance cannot be smaller " +
            "than the closest distance.";

        return;
    }


    // Calculate orbital eccentricity

    const eccentricity = (1 - rp / ra) / (1 + rp / ra);


    // Calculate the ratio of orbital speeds

    const speedRatio = ra / rp;


    // Check calculation range

    if (!Number.isFinite(speedRatio)) {

        eccentricityResult.textContent =
            "Values are outside the calculation range.";

        return;
    }


    // Display answers

    eccentricityResult.textContent =
        "Answer (Eccentricity): " +
        eccentricity.toFixed(5);

    speedRatioResult.textContent =
        "Answer (Speed Ratio): " +
        speedRatio.toFixed(4) + "x";


    // Explain the results

    if (rp === ra) {

        orbitExplanation.textContent =
            "The planet has a circular orbit and travels " +
            "at a constant orbital speed.";
    }

    else {

        orbitExplanation.textContent =
              "The planet moves " + speedRatio.toFixed(4) +
    " times as fast at its closest point to the star as at its farthest point.";
    }

});


// Clear results when inputs change

periapsisInput.addEventListener("input", clearOrbitResults);

apoapsisInput.addEventListener("input", clearOrbitResults);


// Reset calculator

orbitResetButton.addEventListener("click", function() {

    periapsisInput.value = "";
    apoapsisInput.value = "";

    clearOrbitResults();
});
