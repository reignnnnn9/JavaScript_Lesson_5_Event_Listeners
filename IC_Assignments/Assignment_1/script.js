// Objective
// Create an interactive color picker that responds to mouse events and provides real-time visual feedback.

// Requirements
// Create a color palette with 6 different colored squares-
// Implement a canvas area that changes color when you click on a palette color
// Add a text display showing the current color name
// Include a reset button to clear the canvas
// Add hover effects to the color swatches

// JavaScript Requirements
// Add click event listeners to each color swatch
// Update the canvas background color when a swatch is clicked
// Update the current color display text
// Implement the reset functionality
// Add hover effects (optional enhancement)

// Success Criteria
//  All color swatches respond to clicks
//  Canvas changes color when swatches are clicked
//  Current color text updates correctly
//  Reset button clears the canvas
//  Code is well-commented and organized

const colorSwatches = document.querySelectorAll('.color-swatch');
const colorCanvas = document.getElementById('colorCanvas');
const currentColor = document.getElementById('currentColor');
const reset = document.getElementById('resetCanvas');

colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', function(event) {
        const selectedColor = event.target.dataset.color;
        colorCanvas.style.backgroundColor = selectedColor;
        currentColor.textContent = selectedColor;
    })
})

resetCanvas.addEventListener('click', function() {
    colorCanvas.style.backgroundColor = 'white';
    currentColor.textContent = 'None';
})