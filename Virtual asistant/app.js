let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-US";
    window.speechSynthesis.speak(text_speak);
}

function smtech(){
    let day = new Date();
    let hours = day.getHours();
    if(hours >= 0 && hours<12){
        speak("Good Morning Sir");
    }
    else if(hours >= 12 && hours<18){
        
        speak("Good Afternoon Sir");
    }
    else{
        
        speak("Good Evening Sir");
    }
}

// window.addEventListener('load', ()=>{
//     smtech();
// });


let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();
recognition.onresult = (event) =>{
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
}

btn.addEventListener('click', ()=>{
    recognition.start();
    btn.style.display = "none";
    content.style.display = "block";
    voice.style.display = "block";
});

function takeCommand(message){
    btn.style.display = "flex";
    voice.style.display = "none";
    if(message.includes("hello") || message.includes("hi") || message.includes("hey") || message.includes("hi siri") || message.includes("hello siri") || message.includes("hey siri") || message.includes("siri")){
       speak("hello sir, what can i help you");
    }
    else if(message.includes("how are you")){
        speak("I am fine thank you sir");
    }
    else if(message.includes("how are you doing")){
        speak("I am fine sir thank you and you?");
    }
    else if(message.includes("what is your name") || message.includes("what's your name") || message.includes("your name") || message.includes("name")){
        speak("My name is Siri");
    }
    else if(message.includes("what is your job") || message.includes("what's your job") || message.includes("your job") || message.includes("job")){
        speak("My job is to assist you sir");
    }
    else if(message.includes("what is your purpose") || message.includes("what's your purpose") || message.includes("your purpose") || message.includes("purpose")){
        speak("My purpose is to assist you sir");
}
    else if(message.includes("how old are you") || message.includes("what is your age") || message.includes("what's your age") || message.includes("your age") || message.includes("age")){
        speak("I am 1 year old");
    }
    else if(message.includes("what is your favorite color") || message.includes("what's your favorite color") || message.includes("your favorite color") || message.includes("favorite color")){
        speak("My favorite color is blue");
}
    else if(message.includes("Who created you?") || message.includes("who created you") || message.includes("who is your creator") || message.includes("who is your creator?")){
        speak("I was created by Soft Matrix");
    }
    else if(message.includes("open youtube") || message.includes("opening youtube") || message.includes("youtube open") || message.includes("hey siri open youtube")){
        speak("Opening YouTube..");
        window.open("https://www.youtube.com/", "_blank");
    }
    else if(message.includes("open google") || message.includes("opening google") || message.includes("google open") || message.includes("hey siri open google")){
        speak("Opening Google..");
        window.open("https://www.google.com/", "_blank");
    }
    else if(message.includes("open instagram") || message.includes("opening instagram") || message.includes("instagram open") || message.includes("hey siri open instagram")){
        speak("Opening Instagram..");
        window.open("https://www.instagram.com/", "_blank");
    }
    else if(message.includes("open facebook") || message.includes("opening facebook") || message.includes("facebook open") || message.includes("hey siri open facebook")){
        speak("Opening Facebook..");
        window.open("https://www.facebook.com/", "_blank");
    }
    else if(message.includes("open twitter") || message.includes("opening twitter") || message.includes("twitter open") || message.includes("hey siri open twitter")){
        speak("Opening Twitter..");
        window.open("https://www.twitter.com/", "_blank");
    }
    else if(message.includes("open whatsapp") || message.includes("opening whatsapp") || message.includes("whatsapp open") || message.includes("hey siri open whatsapp")){
        speak("Opening Whatsapp..");
        window.open("https://web.whatsapp.com/", "_blank");
    }
    else if(message.includes("open linkedin") || message.includes("opening linkedin") || message.includes("linkedin open") || message.includes("hey siri open linkedin")){
        speak("Opening Linkedin..");
        window.open("https://www.linkedin.com/", "_blank");
    }
    else if(message.includes("open github") || message.includes("opening github") || message.includes("github open") || message.includes("hey siri open github")){
        speak("Opening Github..");
        window.open("https://www.github.com/", "_blank");
    }
    else if(message.includes("open stackoverflow") || message.includes("opening stackoverflow") || message.includes("stackoverflow open") || message.includes("hey siri open stackoverflow")){
        speak("Opening Stackoverflow..");
        window.open("https://stackoverflow.com/", "_blank");
    }
    else if(message.includes("open calculator") || message.includes("opening calculator") || message.includes("calculator open") || message.includes("hey siri open calculator")){
        speak("Opening Calculator..");
        window.open("calculator://", "_blank");
    }
    else if(message.includes("open google maps") || message.includes("opening google maps") || message.includes("google maps open") || message.includes("hey siri open google maps")){
        speak("Opening Google Maps..");
        window.open("https://www.google.com/maps/", "_blank");
    }
   
  else if (
    message.includes("open telegram") || 
    message.includes("opening telegram") || 
    message.includes("telegram open") || 
    message.includes("hey siri open telegram")
) {
    speak("Opening Telegram...");
    window.open("tg://resolve", "_blank"); // Telegram ilovasini ochadi
}
else if (
    message.includes("open chrome") || 
    message.includes("google chrome") || 
    message.includes("chrome open")
) {
    speak("Opening Google Chrome...");
    openApp("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "Google Chrome");
}
else if (
    message.includes("open whatsapp") || 
    message.includes("whatsapp open")
) {
    speak("Opening WhatsApp...");
    window.location.href = "whatsapp://send?text=Hello";
    setTimeout(() => {
        window.location.href = "https://wa.me/";
    }, 1000);
}
else if (
    message.includes("open youtube") || 
    message.includes("youtube open")
) {
    speak("Opening YouTube...");
    window.location.href = "youtube://";
    setTimeout(() => {
        window.location.href = "https://youtube.com";
    }, 1000);
}


else if (
    message.includes("open instagram") || 
    message.includes("instagram open")
) {
    speak("Opening Instagram...");
    window.location.href = "instagram://";
    setTimeout(() => {
        window.location.href = "https://instagram.com";
    }, 1000);
}
else if (
    message.includes("open facebook") || 
    message.includes("facebook open")
) {
    speak("Opening Facebook...");
    window.location.href = "fb://";
    setTimeout(() => {
        window.location.href = "https://facebook.com";
    }, 1000);
}
else if (
    message.includes("open telegram") || 
    message.includes("opening telegram") || 
    message.includes("telegram open") || 
    message.includes("hey siri open telegram")
) {
    speak("Opening Telegram...");
    // Avval ilovani ochishga harakat qiladi
    window.location.href = "tg://resolve";
    
    // Agar ochilmasa, 1 soniyadan keyin rasmiy sayti / marketga yo‘naltiradi
    setTimeout(() => {
        window.location.href = "https://t.me";
    }, 1000);
}

else if(message.includes("time")){
    let time = new Date().toLocaleTimeString(undefined, {hour: "numeric", minute: "numeric"});
    speak("The time is " + time);
}
else if(message.includes("date")){
    let date = new Date().toLocaleTimeString(undefined, {day: "numeric", month: "short"});
    speak("The date is " + date);
}
    else{
        let finalText =  "this is what i found on internet regarding" + message.replace("siri", "") || message.replace ("siri", "");
        speak(finalText);
        window.open(`https://www.google.com/search?q=${message.replace("siri", "")}`, "_blank");
        
    }

   
}