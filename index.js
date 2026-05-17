var textarea = document.getElementById("message");
var characters = document.getElementById("characters");
var warning = document.getElementById("warning");
var maxLength = 200;

function showWarning(message) {
    warning.textContent = message;
    warning.style.display = "block";
}

function hideWarning() {
    warning.style.display = "none";
}

function updateCounter() {
    if (textarea.value.length > maxLength) {
        textarea.value = textarea.value.slice(0, maxLength);
        showWarning("Character limit reached! You cannot type more than 200 characters.");
    }

    var currentLength = textarea.value.length;
    var remainingCharacters = maxLength - currentLength;

    characters.textContent = currentLength + "/" + maxLength + " characters, " + remainingCharacters + " remaining";

    if (currentLength === maxLength) {
        showWarning("Character limit reached! You cannot type more than 200 characters.");
    } else {
        hideWarning();
    }
}

textarea.addEventListener("beforeinput", function (event) {
    if (!event.inputType || !event.inputType.startsWith("insert")) {
        return;
    }

    var selectedCharacters = textarea.selectionEnd - textarea.selectionStart;
    var incomingCharacters = event.data ? event.data.length : 1;
    var nextLength = textarea.value.length - selectedCharacters + incomingCharacters;

    if (nextLength > maxLength) {
        event.preventDefault();
        showWarning("Character limit reached! You cannot type more than 200 characters.");
    }
});

textarea.addEventListener("input", updateCounter);
updateCounter();
