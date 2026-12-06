
const chat = document.getElementById("chat");
const input = document.getElementById("input");
const sendButton = document.getElementById("sendButton");

function offlineReply(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! Welcome to ULTIMATE AI!";
  }

  if (text.includes("your name")) {
    return "I'm ULTIMATE AI!";
  }

  if (text.includes("who are you")) {
    return "I'm your personal AI assistant.";
  }

  if (text.includes("math")) {
    return "Send me a calculation and I'll try to solve it!";
  }

  if (text.includes("game")) {
    return "Game AI mode activated! Tell me about your game.";
  }

  if (text.includes("help")) {
    return "I'm here to help! Ask me a question.";
  }

  if (text.includes("inf iq")) {
    return "♾️ INF IQ AI activated!";
  }

  if (text.includes("assistant")) {
    return "Personal Assistant mode activated!";
  }

  return "I'm currently in OFFLINE MODE. Advanced AI answers require an online AI connection.";
}

function addMessage(sender, message, className) {
  const paragraph = document.createElement("p");
  paragraph.className = "message " + className;

  const bold = document.createElement("strong");
  bold.textContent = sender + ": ";

  paragraph.appendChild(bold);
  paragraph.appendChild(
    document.createTextNode(message)
  );

  chat.appendChild(paragraph);
  chat.scrollTop = chat.scrollHeight;
}

function send() {
  const message = input.value.trim();

  if (!message) return;

  addMessage("You", message, "user");

  const response = offlineReply(message);

  addMessage("ULTIMATE AI", response, "ai");

  input.value = "";
  input.focus();
}

sendButton.addEventListener("click", send);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    send();
  }
});

