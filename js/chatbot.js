const chatInput =
document.querySelector(".chat-input input");

const chatButton =
document.querySelector(".chat-input button");

const chatBody =
document.querySelector(".chat-body");

/* RESPONSES */

const responses = {

  hello:
  "Hello 👋 Welcome to the Smart Student Portal.",

  hi:
  "Hi there 🚀 How can I assist you?",

  portfolio:
  "The portfolio section showcases projects, skills and achievements.",

  todo:
  "The productivity dashboard helps manage tasks and workflow.",

  quiz:
  "The AI quiz system includes timer, scoring and futuristic animations.",

  shop:
  "The luxury tech store allows users to explore futuristic products.",

  robot:
  "The floating robot represents futuristic AI interaction.",

  help:
  "You can ask about portfolio, quiz, tasks, shop or features.",

  music:
  "Use the music button in the navbar to enable ambient audio.",

  dark:
  "Dark mode is currently active with glassmorphism UI."

};

/* SEND */

chatButton.addEventListener("click",sendMessage);

chatInput.addEventListener("keypress",(e)=>{

  if(e.key==="Enter"){

    sendMessage();

  }

});

/* FUNCTION */

function sendMessage(){

  const message=
  chatInput.value.trim();

  if(message==="") return;

  addMessage(message,"user");

  setTimeout(()=>{

    botReply(message);

  },800);

  chatInput.value="";

}

/* ADD MESSAGE */

function addMessage(text,type){

  const div=
  document.createElement("div");

  div.classList.add("message");

  if(type==="user"){

    div.classList.add("user-message");

  }

  else{

    div.classList.add("bot-message");

  }

  div.innerHTML=text;

  chatBody.appendChild(div);

  chatBody.scrollTop=
  chatBody.scrollHeight;

}

/* BOT REPLY */

function botReply(message){

  let text=
  message.toLowerCase();

  let reply=
  "I'm still learning 🤖";

  for(let key in responses){

    if(text.includes(key)){

      reply=responses[key];

    }

  }

  addMessage(reply,"bot");

}