
// Select HTML Elements

const nameInput = document.getElementById("nameInput");

const saveBtn = document.getElementById("saveBtn");

const displayName = document.getElementById("displayName");

const removeBtn = document.getElementById("removeBtn");

const darkBtn = document.getElementById("darkBtn");

const clearBtn = document.getElementById("clearBtn");


// Task 2: Display Saved Name When Page Loads

const savedName = localStorage.getItem("userName");

if (savedName) {

    displayName.textContent = "Saved Name: " + savedName;

}


// Task 1 and 3: Save and Update Name

saveBtn.addEventListener("click", function() {

    const name = nameInput.value.trim();

    if (name === "") {

        alert("Please enter your name");

        return;

    }

    // Save Name in Local Storage

    localStorage.setItem("userName", name);

    // Update Display

    displayName.textContent = "Saved Name: " + name;

    nameInput.value = "";

});


// Task 4: Remove Name

removeBtn.addEventListener("click", function() {

    localStorage.removeItem("userName");

    displayName.textContent = "";

    nameInput.value = "";

});


// Task 5: Dark Mode Persistence

// Check saved dark mode when page loads

const savedDarkMode = localStorage.getItem("darkMode");

if (savedDarkMode === "true") {

    document.body.classList.add("dark-mode");

}


// Toggle Dark Mode

darkBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    // Save Dark Mode State

    const isDarkMode = document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", isDarkMode);

});


// Task 6: Clear All Storage

clearBtn.addEventListener("click", function() {

    localStorage.clear();

    displayName.textContent = "";

    nameInput.value = "";

    document.body.classList.remove("dark-mode");

    alert("All Data Cleared Successfully");

});
