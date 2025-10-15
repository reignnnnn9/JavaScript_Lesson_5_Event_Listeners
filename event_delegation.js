// Get references to our elements
const addItemBtn = document.getElementById('addItem');
const itemList = document.getElementById('itemList');
const delegationOutput = document.getElementById('delegationOutput');
let itemCounter = 3; // Start counting from 3 since we have 3 initial items

// Helper function to log delegation events
function logDelegation(message) {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.innerHTML = `<strong>${timestamp}</strong> - ${message}`;
    delegationOutput.appendChild(logEntry);
}

// Add new items when the 'Add New Item' button is clicked
addItemBtn.addEventListener('click', function() {
    itemCounter++;
    const newItem = document.createElement('li');
    newItem.innerHTML = `Item ${itemCounter} <button class="remove-btn">Remove</button>`;
    itemList.appendChild(newItem);
    logDelegation(`Added Item ${itemCounter}`);
})

itemList.addEventListener('click', function(event) {
    //  Check if the clicked element is a remove button
    if (event.target.classList.contains('remove-btn')) {
        const listItem = event.target.parentElement; // Get the parent <li>
        const itemText = listItem.textContent.trim().split(' ')[0] +  " " + listItem.textContent.trim().split(' ')[1]; // Extract 'Item X'
        listItem.remove(); // Remove the entire list item
        logDelegation(`Removed ${itemText} using event delegation`);

    }
})

// Also handle clicks on the list items themselves
itemList.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        const itemText = event.target.textContent.trim().split(' ')[0] +  " " + event.target.textContent.trim().split(' ')[1];;
        logDelegation(`Clicked on ${itemText}`);
    }
});