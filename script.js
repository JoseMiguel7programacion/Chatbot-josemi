const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const button = document.getElementById("sendBtn");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("msg", sender);
  msg.textContent = text;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

// Mensaje inicial
addMessage(
  "Hola 👋 Soy tu asistente de la asignatura DASP. Pregúntame solo sobre desarrollo de aplicaciones y servicios.",
  "bot"
);

button.addEventListener("click", sendMessage);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  try {
    const response = await fetch("https://copilot5.p.rapidapi.com/copilot", {
      method: "POST",
      headers: {
        "x-rapidapi-key": "e001ba6674msh0804ec8fd432c34p121e26jsn3b13b126663f",
        "x-rapidapi-host": "copilot5.p.rapidapi.com",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `Pregunta de DASP: ${text}`,
        conversation_id: null,
        mode: "CHAT",
        markdown: false
      })
    });

    const data = await response.json();
    addMessage(data.data?.message || "No tengo respuesta para eso.", "bot");

  } catch {
    addMessage("Error de conexión con el servidor.", "bot");
  }
}
