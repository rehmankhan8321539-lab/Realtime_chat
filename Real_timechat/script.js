const chatBox = document.getElementById("chatBox");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");


// Get saved messages from localStorage

let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];


// Display existing messages

messages.forEach(message => {
    displayMessage(message);
});


// Send message

messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = messageInput.value.trim();

    // Don't send empty messages

    if (text === "") {
        return;
    }


    // Create user message

    const userMessage = {

        text: text,

        sender: "user",

        time: new Date().toISOString()

    };


    // Save message

    messages.push(userMessage);

    localStorage.setItem(
        "chatMessages",
        JSON.stringify(messages)
    );


    // Display message

    displayMessage(userMessage);


    // Clear input

    messageInput.value = "";

    messageInput.focus();


    // Bot response

    setTimeout(() => {

        const botMessage = {

            text: getBotResponse(text),

            sender: "bot",

            time: new Date().toISOString()

        };


        messages.push(botMessage);

        localStorage.setItem(
            "chatMessages",
            JSON.stringify(messages)
        );


        displayMessage(botMessage);

    }, 700);

});


// Display message on screen

function displayMessage(message) {

    // Create message container

    const messageElement = document.createElement("div");

    messageElement.classList.add("message");


    // Different style for user and bot

    if (message.sender === "user") {

        messageElement.classList.add("sent");

    } else {

        messageElement.classList.add("received");

    }


    // Message text

    const textElement = document.createElement("div");

    textElement.classList.add("message-text");

    textElement.textContent = message.text;


    // Timestamp

    const timeElement = document.createElement("span");

    timeElement.classList.add("timestamp");

    timeElement.textContent = formatTime(message.time);


    // Add elements

    messageElement.appendChild(textElement);

    messageElement.appendChild(timeElement);


    // Add message to chat box

    chatBox.appendChild(messageElement);


    // Scroll to latest message

    chatBox.scrollTop = chatBox.scrollHeight;

}


// Format timestamp

function formatTime(time) {

    const date = new Date(time);

    return date.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

}


// Simple chatbot

function getBotResponse(message) {

    const text = message.toLowerCase();


    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {

        return "Hello! 👋 How can I help you?";

    }


    if (text.includes("how are you")) {

        return "I'm doing great! Thanks for asking 😊";

    }


    if (text.includes("name")) {

        return "I'm your simple frontend chatbot.";

    }


    if (text.includes("help")) {

        return "Sure! You can ask me about my features.";

    }


    if (text.includes("bye")) {

        return "Goodbye! Have a great day 👋";

    }


    return "That's interesting! Tell me more.";
}