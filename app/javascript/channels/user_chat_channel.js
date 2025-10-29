import consumer from "./consumer";

const userChatChannel = consumer.subscriptions.create("UserChatChannel", {
  connected() {
    console.log("Connected to UserChatChannel.");
  },

  disconnected() {
    console.log("Disconnected from UserChatChannel.");
  },

  received(data) {
    const messagesDiv = document.getElementById("messages");
    if (messagesDiv && data.content) {
      const messageElement = document.createElement("p");
      messageElement.textContent = data.content;
      messagesDiv.appendChild(messageElement);
    }
  }
});

function sendMessage(content) {
  userChatChannel.perform("speak", { content: content });
}

export { sendMessage };
