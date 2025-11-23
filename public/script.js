const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Set background halaman utama dengan pemandangan Indonesia
document.addEventListener("DOMContentLoaded", function() {
    document.title = "GEMINI CHATBOT 22 Nov 2025";
    document.body.style.backgroundImage = "url('https://images.pexels.com/photos/2387963/pexels-photo-2387963.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed"; // Membuat background tidak ikut scroll
});

// Inject CSS for blinking animation
const style = document.createElement("style");
style.innerHTML = `
  @keyframes blink-colors {
    0% { color: #ff8c8c; }
    20% { color: #ffd08c; }
    40% { color: #a0ff8c; }
    60% { color: #8cdaff; }
    80% { color: #d58cff; }
    100% { color: #ff8c8c; }
  }
 
  .blinking-thinking {
    animation: blink-colors 2s linear infinite;
  }
`;
document.head.appendChild(style);

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  // Show a temporary "Thinking..." message and keep a reference to it
  const thinkingMsg = appendMessage("bot", "Thinking...");
  thinkingMsg.classList.add("blinking-thinking"); // Add blinking class

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        conversation: [{ role: "user", text: userMessage }],
      }),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok.");
    }

    const data = await response.json();

    // Update the "Thinking..." message with the actual response or a fallback
    if (data && data.result) {
      thinkingMsg.textContent = data.result;
    } else {
      thinkingMsg.textContent = "Sorry, no response received.";
    }
  } catch (error) {
    console.error("Fetch Error:", error);
    // Update the "Thinking..." message with an error notification
    thinkingMsg.textContent = "Failed to get response from server.";
  } finally {
    // Stop the blinking effect
    thinkingMsg.classList.remove("blinking-thinking");

    // Ensure the chatbox scrolls to the latest message after update
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  // Scroll to the bottom to make the new message visible
  chatBox.scrollTop = chatBox.scrollHeight;
  // Return the message element so it can be modified later
  return msg;
}
