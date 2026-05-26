const socket = new WebSocket("ws://localhost:5000");

const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");

function getCurrentTime() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  minutes = minutes < 10 ? "0" + minutes : minutes;

  return `${hours}:${minutes} ${ampm}`;
}

function createMessage(message, type) {

  const messageWrapper = document.createElement("div");

  messageWrapper.classList.add("message");
  messageWrapper.classList.add(type);

  const text = document.createElement("div");
  text.classList.add("message-text");
  text.textContent = message;

  const time = document.createElement("div");
  time.classList.add("message-time");
  time.textContent = getCurrentTime();

  messageWrapper.appendChild(text);
  messageWrapper.appendChild(time);

  chatBox.appendChild(messageWrapper);

  chatBox.scrollTop = chatBox.scrollHeight;
}

socket.onmessage = (event) => {
  createMessage(event.data, "received");
};

function sendMessage() {

  const message = messageInput.value.trim();

  if (message === "") return;

  createMessage(message, "sent");

  socket.send(message);

  messageInput.value = "";
}

messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});