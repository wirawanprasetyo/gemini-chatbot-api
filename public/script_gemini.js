document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  /**
   * Appends a message to the chat box.
   * @param {string} message - The message content.
   * @param {string} sender - The sender of the message ('user' or 'bot').
   * @returns {HTMLElement} The created message element.
   */
  const addMessage = (message, sender) => {
    const messageElement = document.createElement("div");
    messageElement.classList.add("chat-message", `${sender}-message`);
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);
    // Scroll to the bottom of the chat box
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
  };
  document.addEventListener("DOMContentLoaded", () => {
    const chatForm = document.getElementById("chat-form");
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    /**
     * Appends a message to the chat box.
     * @param {string} message - The message content.
     * @param {string} sender - The sender of the message ('user' or 'bot').
     * @returns {HTMLElement} The created message element.
     */
    const addMessage = (message, sender) => {
      const messageElement = document.createElement("div");
      messageElement.classList.add("chat-message", `${sender}-message`);
      messageElement.textContent = message;
      chatBox.appendChild(messageElement);
      // Scroll to the bottom of the chat box
      chatBox.scrollTop = chatBox.scrollHeight;
      return messageElement;
    };

    /**
     * Handles the form submission to send a message to the chatbot API.
     * @param {Event} e - The form submission event.
     */
    const handleChatSubmit = async (e) => {
      e.preventDefault();
      const userMessage = userInput.value.trim();

      if (!userMessage) {
        return;
      }

      // 1. Add the user's message to the chat box.
      addMessage(userMessage, "user");
      userInput.value = "";

      // 2. Show a temporary "Thinking..." bot message.
      const thinkingMessageElement = addMessage("Thinking...", "bot");

      try {
        // 3. Send the user's message to the backend API.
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
          // Handle HTTP errors like 404 or 500
          throw new Error("Failed to get response from server.");
        }

        const data = await response.json();

        // 4. Replace "Thinking..." with the AI's reply or an error message.
        if (data && data.result) {
          thinkingMessageElement.textContent = data.result;
        } else {
          thinkingMessageElement.textContent = "Sorry, no response received.";
        }
      } catch (error) {
        // 5. Handle network errors or issues with the fetch call.
        console.error("Chat API Error:", error);
        thinkingMessageElement.textContent =
          "Failed to get response from server.";
      } finally {
        // Ensure the final message is visible
        chatBox.scrollTop = chatBox.scrollHeight;
      }
    };

    chatForm.addEventListener("submit", handleChatSubmit);
  });

  /**
   * Handles the form submission to send a message to the chatbot API.
   * @param {Event} e - The form submission event.
   */
  const handleChatSubmit = async (e) => {
    e.preventDefault();
    const userMessage = userInput.value.trim();

    if (!userMessage) {
      return;
    }

    // 1. Add the user's message to the chat box.
    addMessage(userMessage, "user");
    userInput.value = "";

    // 2. Show a temporary "Thinking..." bot message.
    const thinkingMessageElement = addMessage("Thinking...", "bot");

    try {
      // 3. Send the user's message to the backend API.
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
        // Handle HTTP errors like 404 or 500
        throw new Error("Failed to get response from server.");
      }

      const data = await response.json();

      // 4. Replace "Thinking..." with the AI's reply or an error message.
      if (data && data.result) {
        thinkingMessageElement.textContent = data.result;
      } else {
        thinkingMessageElement.textContent = "Sorry, no response received.";
      }
    } catch (error) {
      // 5. Handle network errors or issues with the fetch call.
      console.error("Chat API Error:", error);
      thinkingMessageElement.textContent =
        "Failed to get response from server.";
    } finally {
      // Ensure the final message is visible
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  };

  chatForm.addEventListener("submit", handleChatSubmit);
});
I'm building a chatbot web app using Node.js + Express (backend) and Vanilla JavaScript (frontend). My backend exposes a POST endpoint at /api/chat that expects a JSON body in this format:
{
    "conversation": [
        { "role": "user", "text": "<user_message>" }
    ]
}

The backend uses Google Gemini API to generate AI responses and returns a JSON object like:{ "result": "<gemini_ai_response>" }On the frontend, I have a form with a text input and a submit button. When the user submits the form, I want to:- Add the user's message to the chat box.- Show a temporary "Thinking..." bot message.- Send the user's message as a POST request to /api/chat (with JSON body above).- When the response arrives, replace the "Thinking..." message with the AI's reply (from the `result` property).- If an error occurs or no result is received, show "Sorry, no response received." or "Failed to get response from server."Can you help me write the complete script.js for the frontend (Vanilla JS, no frameworks) that covers this flow, including proper error handling and DOM manipulation? Please make sure the code is simple and production-ready.The HTML structure is:


    <div id="chat-box" class="chat-box"></div>
    <form id="chat-form">
      <input type="text" id="user-input" placeholder="Type your message..." autocomplete="off" required />
      <button type="submit">Send</button>
    </form>

Please provide the complete code for script.js only, matching the backend API spec above.