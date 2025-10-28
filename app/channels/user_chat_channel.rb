class UserChatChannel < ApplicationCable::Channel
  def subscribed
    stream_from "user_chat_channel"
  end

  def unsubscribed
    # Any cleanup needed when channel is unsubscribed
  end

  def talk(data)
    message = data["content"]
    ActionCable.server.broadcast("user_chat_channel", { content: message })
  end
end
