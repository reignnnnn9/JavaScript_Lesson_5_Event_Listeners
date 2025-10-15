const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');
const propagationOutput = document.getElementById('propagationOutput');

// Helper function to log propagation events
function logPropogation(phase, elementID) {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.innerHTML = `<strong>${timestamp}</strong> - ${phase}: ${elementID}`;
    propogationOutput.appendChild(logEntry);
};

// Add event listeners to all three elements for both phases
[outer, middle, inner].forEach((element, index) => {
    const elementId = element.id;

    // Capturing Phase - events travel from root to target
    element.addEventListener('click', function(event) {
        logPropogation('CAPTURING', elementId);
    }, true) // true = capturing phase

    // Bubbling Phase - events travel from target back to root
    element.addEventListener('click', function(event) {
        logPropogation('BUBBLING', elementId);
    }, false); // false = bubbling phase
})

// Add stopPropogation example to inner element
inner.addEventListener('click', function(event) {
    if (event.shiftKey) { // Hold Shift while clicking
        event.stopPropagation();
        logPropagation('STOPPED', 'Propagation stopped at inner element');
    }
});