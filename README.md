# Sorting Visualizer

A lightweight browser tool built to visualize classic sorting algorithms. This project focuses on the intersection of algorithm logic and asynchronous DOM rendering, allowing users to see exactly how data moves during the sorting process.

## How to Use

1. **Clone & Open**: Clone the repository and open `index.html` in any modern browser. No build steps or dependencies required.
2. **Setup Data**: Click **"Generate New Array"** to create a randomized set of data bars.
3. **Configure Settings**:
   - Choose between **Bubble Sort** or **Selection Sort**.
   - Adjust the **Speed** slider (Slower for analysis, Faster for quick results).
4. **Run**: Click **"Start Sorting"** to begin the animation.
5. **Analyze**: Use the real-time counters to compare the efficiency (swaps and comparisons) of different algorithms on the same data set.

## Technical Implementation

### The Rendering Engine
The primary challenge in this project was JavaScript's single-threaded nature. Standard loops execute instantly, which would make the sorting appear finished as soon as the button is clicked. 

To solve this, I implemented a custom `sleep` function using `Promises`. By using `async/await` within the sorting loops, I can force the execution to pause, giving the browser time to paint the color changes (Yellow for comparison, Red for swaps) before moving to the next step.

```javascript
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
