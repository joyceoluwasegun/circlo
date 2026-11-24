import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { SmileIcon } from "lucide-react";

import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";

// Common reaction emojis
const commonEmojis = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

// Get a consistent local date key
const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Display Today, Yesterday, or the full date
const getDateLabel = (date) => {
  const today = new Date();
  const yesterday = new Date();

  yesterday.setDate(yesterday.getDate() - 1);

  if (getDateKey(date) === getDateKey(today)) return "Today";
  if (getDateKey(date) === getDateKey(yesterday)) return "Yesterday";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
    toggleReaction,
  } = useChatStore();

  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  const [activeReactionPicker, setActiveReactionPicker] = useState(null);

  useEffect(() => {
    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [
    selectedUser,
    getMessagesByUserId,
    subscribeToMessages,
    unsubscribeFromMessages,
  ]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleReactionClick = (messageId, emoji) => {
    toggleReaction(messageId, emoji);
    setActiveReactionPicker(null);
  };

  return (
    <>
      <ChatHeader />

      <div className="flex-1 px-6 overflow-y-auto py-8">
        {messages.length > 0 && !isMessagesLoading ? (
          <div className="max-w-3xl mx-auto space-y-6">

            {messages.map((msg, index) => {
              const messageDate = new Date(msg.createdAt);
              const previousMessage = messages[index - 1];

              const showDateSeparator =
                index === 0 ||
                getDateKey(messageDate) !==
                  getDateKey(new Date(previousMessage.createdAt));

              const groupedReactions = Object.values(
                (msg.reactions || []).reduce((groups, reaction) => {
                  if (!groups[reaction.emoji]) {
                    groups[reaction.emoji] = {
                      emoji: reaction.emoji,
                      count: 0,
                      users: [],
                    };
                  }

                  groups[reaction.emoji].count += 1;
                  groups[reaction.emoji].users.push(
                    String(reaction.userId)
                  );

                  return groups;
                }, {})
              );

              const isOwnMessage =
                String(msg.senderId) === String(authUser._id);

              return (
                <div key={msg._id}>

                  {/* Date Separator */}
                  {showDateSeparator && (
                    <div className="flex justify-center my-6">
                      <span className="text-xs bg-slate-800 text-slate-400 px-4 py-2 rounded-full">
                        {getDateLabel(messageDate)}
                      </span>
                    </div>
                  )}

                  {/* Message */}
                  <div
                    className={`chat ${
                      isOwnMessage ? "chat-end" : "chat-start"
                    }`}
                  >
                    <div className="relative max-w-full group">

                      {/* Compact Reaction Picker */}
                      {activeReactionPicker === msg._id && (
                        <div
                          className={`absolute bottom-full mb-3 z-50 flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-full px-3 py-2 shadow-xl whitespace-nowrap ${
                            isOwnMessage ? "right-0" : "left-0"
                          }`}
                        >
                          {commonEmojis.map((emoji) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() =>
                                handleReactionClick(msg._id, emoji)
                              }
                              className="text-xl p-1 hover:scale-125 transition-transform"
                              aria-label={`React with ${emoji}`}
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Message Bubble */}
                      <div
                        className={`chat-bubble relative min-w-[120px] ${
                          isOwnMessage
                            ? "bg-cyan-600 text-white"
                            : "bg-slate-800 text-slate-200"
                        }`}
                      >
                        {msg.image && (
                          <img
                            src={msg.image}
                            alt="Shared"
                            className="rounded-lg h-48 object-cover"
                          />
                        )}

                        {msg.text && (
                          <p className="mt-2">{msg.text}</p>
                        )}

                        <p className="text-xs mt-1 opacity-75 flex items-center gap-1">
                          {messageDate.toLocaleTimeString("en-GB", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </p>
                      </div>

                      {/* Hover Reaction Button */}
                      {!String(msg._id).startsWith("temp-") && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveReactionPicker(
                              activeReactionPicker === msg._id
                                ? null
                                : msg._id
                            )
                          }
                          aria-label="React to message"
                          className={`absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 border border-slate-700 rounded-full p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-700 z-10 ${
                            isOwnMessage
                              ? "left-0 -translate-x-full"
                              : "right-0 translate-x-full"
                          }`}
                        >
                          <SmileIcon className="w-4 h-4" />
                        </button>
                      )}

                      {/* Display Reactions */}
                      {groupedReactions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {groupedReactions.map((reaction) => {
                            const hasReacted = reaction.users.includes(
                              String(authUser._id)
                            );

                            return (
                              <button
                                key={reaction.emoji}
                                type="button"
                                onClick={() =>
                                  toggleReaction(msg._id, reaction.emoji)
                                }
                                className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs transition-colors ${
                                  hasReacted
                                    ? "bg-cyan-500/20 border-cyan-500"
                                    : "bg-slate-800 border-slate-700 hover:border-slate-500"
                                }`}
                              >
                                <span>{reaction.emoji}</span>
                                <span className="text-slate-300">
                                  {reaction.count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}

            {/* Scroll target */}
            <div ref={messageEndRef} />

          </div>
        ) : isMessagesLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceholder name={selectedUser.fullName} />
        )}
      </div>

      <MessageInput />
    </>
  );
}

export default ChatContainer;
