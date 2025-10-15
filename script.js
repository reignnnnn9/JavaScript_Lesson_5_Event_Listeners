// Get references to DOM elements
const button = document.getElementById('clickMe');
const output = document.getElementById('output');

// Add event listener for click events
button.addEventListener('click', function(event) {
    // This function runs when the button is clicked
    const timestamp = new Date().toLocaleTimeString();
    output.innerHTML = `
        <p><strong>Button clicked at ${timestamp}!</strong></p>
        <p>Event type: ${event.type}</p>
        <p>Event target: ${event.target.tagName}</p>
    `;
});

const element = document.getElementById('myElement');

// Click events
// element.addEventListener('click', function(event) {
//     console.log('Element was clicked');
// });

// element.addEventListener('dblclick', function(event) {
//     console.log('Element was double-clicked');
// });

// // Mouse movement events
// element.addEventListener('mouseover', function(event) {
//     console.log('Mouse entered the element');
// });

// element.addEventListener('mouseout', function(event) {
//     console.log('Mouse left the element');
// });

// element.addEventListener('mousedown', function(event) {
//     console.log('Mouse button was pressed down');
// });

// element.addEventListener('mouseup', function(event) {
//     console.log('Mouse button was released');
// });

// const input = document.getElementById('myInput');

// input.addEventListener('keydown', function(event) {
//     console.log('Key pressed:', event.key);
//     console.log('Key code:', event.code);
// });

// input.addEventListener('keyup', function(event) {
//     console.log('Key released:', event.key);
// });

// input.addEventListener('keypress', function(event) {
//     console.log('Key character:', event.key);
// });

// const form = document.getElementById('myForm');
// const input2 = document.getElementById('myInput2');

// // Form submission
// form.addEventListener('submit', function(event) {
//     event.preventDefault(); // Prevent default form submission
//     console.log('Form submitted');
// });

// // Input changes
// input2.addEventListener('input', function(event) {
//     console.log('Input value changed:', event.target.value);
// });

// input2.addEventListener('change', function(event) {
//     console.log('Input value changed and lost focus:', event.target.value);
// });

// // Focus events
// input2.addEventListener('focus', function(event) {
//     console.log('Input gained focus');
// });

// input2.addEventListener('blur', function(event) {
//     console.log('Input lost focus');
// });

element.addEventListener('click', function(event) {
    // Event type
    console.log('Event type:', event.type); // 'click'
    
    // Element that triggered the event
    console.log('Target element:', event.target);
    
    // Current element (where the listener is attached)
    console.log('Current element:', event.currentTarget);
    
    // Mouse coordinates (for mouse events)
    console.log('X coordinate:', event.clientX);
    console.log('Y coordinate:', event.clientY);
    
    // Keyboard information (for keyboard events)
    console.log('Key pressed:', event.key);
    console.log('Key code:', event.code);
    console.log('Ctrl pressed:', event.ctrlKey);
    console.log('Shift pressed:', event.shiftKey);
    console.log('Alt pressed:', event.altKey);
});

element.addEventListener('click', function(event) {
    // Prevent the default behavior
    event.preventDefault();
    
    // Stop event propagation
    event.stopPropagation();
    
    // Stop immediate propagation
    event.stopImmediatePropagation();
});