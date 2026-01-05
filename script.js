// --- DOM Elements ---
const container = document.getElementById("visualizer-container");
const generateBtn = document.getElementById("generate-btn");
const startBtn = document.getElementById("start-btn");
const algoSelect = document.getElementById("algo-select");
const speedSlider = document.getElementById("speed-slider");

// Stats Elements
const compCountSpan = document.getElementById("comp-count");
const swapCountSpan = document.getElementById("swap-count");
const complexitySpan = document.getElementById("complexity-val");

// --- Global Variables ---
let bars = [];
const numberOfBars = 40;
let delay = 50; 
let comparisons = 0;
let swaps = 0;

// --- Helper Functions ---

// Generate random integer
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Sleep function for animation delay
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Reset stats counters in UI
function resetStats() {
    comparisons = 0;
    swaps = 0;
    compCountSpan.innerText = "0";
    swapCountSpan.innerText = "0";
}

// Update stats in UI
function updateStats() {
    compCountSpan.innerText = comparisons;
    swapCountSpan.innerText = swaps;
}

// --- Core Logic ---

// Generate a new array of bars
function generateArray() {
    container.innerHTML = ""; // Clear existing
    bars = [];
    resetStats();

    // Reset visual state
    const barsList = document.querySelectorAll('.bar');
    barsList.forEach(bar => bar.classList.remove('sorted'));

    for (let i = 0; i < numberOfBars; i++) {
        const height = randomInt(30, 300);
        const bar = document.createElement("div");
        
        bar.style.height = `${height}px`;
        bar.classList.add("bar");
        
        container.appendChild(bar);
        bars.push(bar);
    }
}

// 1. Bubble Sort Algorithm
async function bubbleSort() {
    complexitySpan.innerText = "O(N²)"; // Worst Case Time Complexity
    
    for (let i = 0; i < bars.length; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {
            
            // Visual: Comparing
            bars[j].classList.add("compare");
            bars[j + 1].classList.add("compare");
            await sleep(delay);

            const height1 = parseInt(bars[j].style.height);
            const height2 = parseInt(bars[j + 1].style.height);

            comparisons++;
            updateStats();

            if (height1 > height2) {
                // Visual: Swapping
                bars[j].classList.add("swap");
                bars[j + 1].classList.add("swap");

                // Logic: Swap heights
                bars[j].style.height = `${height2}px`;
                bars[j + 1].style.height = `${height1}px`;
                
                swaps++;
                updateStats();
                await sleep(delay);

                bars[j].classList.remove("swap");
                bars[j + 1].classList.remove("swap");
            }

            // Visual: Reset comparison color
            bars[j].classList.remove("compare");
            bars[j + 1].classList.remove("compare");
        }
        // Element is sorted
        bars[bars.length - i - 1].classList.add("sorted");
    }
    // Ensure the first element is marked sorted
    bars[0].classList.add("sorted");
}

// 2. Selection Sort Algorithm
async function selectionSort() {
    complexitySpan.innerText = "O(N²)"; 

    for (let i = 0; i < bars.length; i++) {
        let minIndex = i;
        bars[i].classList.add("min"); // Highlight current position

        for (let j = i + 1; j < bars.length; j++) {
            bars[j].classList.add("compare");
            await sleep(delay);

            const height1 = parseInt(bars[j].style.height);
            const height2 = parseInt(bars[minIndex].style.height);
            
            comparisons++;
            updateStats();

            if (height1 < height2) {
                // New minimum found
                bars[minIndex].classList.remove("min"); // Remove old min highlight
                minIndex = j;
                bars[minIndex].classList.add("min"); // Highlight new min
            }
            bars[j].classList.remove("compare");
        }

        // Swap the found minimum with the first element
        if (minIndex !== i) {
            const heightI = parseInt(bars[i].style.height);
            const heightMin = parseInt(bars[minIndex].style.height);
            
            bars[i].style.height = `${heightMin}px`;
            bars[minIndex].style.height = `${heightI}px`;
            
            swaps++;
            updateStats();
        }

        bars[minIndex].classList.remove("min");
        bars[i].classList.remove("min");
        bars[i].classList.add("sorted");
    }
}

// --- Event Listeners ---

// Update speed dynamically
speedSlider.addEventListener("input", (e) => {
    // Invert value so higher slider = faster speed (lower delay)
    delay = 210 - parseInt(e.target.value);
});

generateBtn.addEventListener("click", () => {
    generateArray();
    startBtn.disabled = false;
});

startBtn.addEventListener("click", async () => {
    startBtn.disabled = true;
    generateBtn.disabled = true;
    algoSelect.disabled = true;

    const algorithm = algoSelect.value;

    if (algorithm === "bubble") {
        await bubbleSort();
    } else if (algorithm === "selection") {
        await selectionSort();
    }

    startBtn.disabled = false;
    generateBtn.disabled = false;
    algoSelect.disabled = false;
});

// Initialize
generateArray();
