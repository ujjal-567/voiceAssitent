let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-IN";
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let hours = new Date().getHours();
    if (hours > 0 && hours < 12) speak("Good Morning, tell me how can I help you");
    else if (hours >= 12 && hours < 16) speak("Good afternoon, tell me how can I help you");
    else if (hours >= 16 && hours < 22) speak("Good Evening, tell me how can I help you");
    else speak("Good night, tell me how can I help you");
}

window.addEventListener('load', wishMe);

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let transcript = event.results[event.resultIndex][0].transcript;
    content.innerText = transcript;
    takecommand(transcript);
};

recognition.onend = () => {
    btn.style.display = "flex";
    voice.style.display = "none";
};

btn.addEventListener('click', () => {
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
});

function takecommand(message) {
    message = message.toLowerCase();
    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello sir, what can I help you with?");
    } else if (message.includes("your name")) {
        speak("My name is Zero2.");
    } else if (message.includes("who are you")) {
        speak("I am a virtual assistant, Zero2, created by Ujjal Das.");
    } else if (message.includes("open youtube")) {
        speak("Yes, opening YouTube.");
        window.open("https://www.youtube.com/");
    } else if (message.includes("open facebook")) {
        speak("Yes, opening Facebook.");
        window.open("https://www.facebook.com/");
    } else if (message.includes("open google")) {
        speak("Yes, opening Google.");
        window.open("https://www.google.com/");
    } else if (message.includes("open instagram")) {
        speak("Yes, opening Instagram.");
        window.open("https://www.instagram.com/");
    } else if (message.includes("open whatsapp")) {
        speak("Yes, opening WhatsApp Web.");
        window.open("https://web.whatsapp.com/");
    } else if (message.includes("time")) {
        let time = new Date().toLocaleString(undefined, {hour:"numeric", minute:"numeric"});
        speak(`The time is ${time}`);
    } else if (message.includes("date")) {
        let date = new Date().toLocaleString(undefined, {day:"numeric", month:"short"});
        speak(`Today's date is ${date}`);
    } else {
        let query = message.replace(/zero2|zero two|zero to|02/gi, "").trim();
        let finalText = `This is what I found on the internet regarding ${query}`;
        speak(finalText);
        window.open(`https://www.google.com/search?q=${query}`);
    }
}
