const typingElement = document.getElementById("typing");

const messages = [
    "Exploring the world of technology.",
    "Learning something new every day.",
    "Creating ideas through imagination.",
    "Growing through curiosity and experience."
];

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentMessage = messages[messageIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentMessage.substring(0, characterIndex);

    if (!deleting && characterIndex === currentMessage.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && characterIndex === 0) {
        deleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();
