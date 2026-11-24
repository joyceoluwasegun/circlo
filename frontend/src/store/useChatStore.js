
import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  allContacts: [],
  chats: [],
  messages: [],
  activeTab: "chats",
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  isSoundEnabled: JSON.parse(localStorage.getItem("isSoundEnabled")) === true,

  toggleSound: () => {
    localStorage.setItem("isSoundEnabled", !get().isSoundEnabled);
    set({ isSoundEnabled: !get().isSoundEnabled });
  },

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),

  getAllContacts: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/contacts");
      set({ allContacts: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMyChatPartners: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/chats");
      set({ chats: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessagesByUserId: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    const { authUser } = useAuthStore.getState();

    const tempId = `temp-${Date.now()}`;

    const optimisticMessage = {
      _id: tempId,
      senderId: authUser._id,
      receiverId: selectedUser._id,
      text: messageData.text,
      image: messageData.image,
      createdAt: new Date().toISOString(),
      isOptimistic: true,
    };

    set({ messages: [...messages, optimisticMessage] });

    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData
      );

      set({
        messages: get().messages.map((msg) =>
          msg._id === tempId ? res.data : msg
        ),
      });
    } catch (error) {
      set({
        messages: get().messages.filter((msg) => msg._id !== tempId),
      });

      toast.error(error.response?.data?.message || "Something went wrong");
    }
  },

  toggleReaction: async (messageId, emoji) => {
    const { messages } = get();
    const { authUser } = useAuthStore.getState();

    const message = messages.find(
      (msg) => String(msg._id) === String(messageId)
    );

    if (!message || !authUser) return;

    const previousReactions = message.reactions || [];

    const existingReaction = previousReactions.find(
      (reaction) => String(reaction.userId) === String(authUser._id)
    );

    let updatedReactions;

    if (existingReaction) {
      if (existingReaction.emoji === emoji) {
        updatedReactions = previousReactions.filter(
          (reaction) => String(reaction.userId) !== String(authUser._id)
        );
      } else {
        updatedReactions = previousReactions.map((reaction) =>
          String(reaction.userId) === String(authUser._id)
            ? { ...reaction, emoji }
            : reaction
        );
      }
    } else {
      updatedReactions = [
        ...previousReactions,
        { userId: authUser._id, emoji },
      ];
    }

    // Update the UI immediately
    set({
      messages: get().messages.map((msg) =>
        String(msg._id) === String(messageId)
          ? { ...msg, reactions: updatedReactions }
          : msg
      ),
    });

    try {
      const res = await axiosInstance.patch(
        `/messages/reaction/${messageId}`,
        { emoji }
      );

      set({
        messages: get().messages.map((msg) =>
          String(msg._id) === String(messageId) ? res.data : msg
        ),
      });
    } catch (error) {
      set({
        messages: get().messages.map((msg) =>
          String(msg._id) === String(messageId)
            ? { ...msg, reactions: previousReactions }
            : msg
        ),
      });

      toast.error(
        error.response?.data?.message || "Could not update reaction"
      );
    }
  },

  subscribeToMessages: () => {
    const { selectedUser } = get();

    if (!selectedUser) return;

    const socket = useAuthStore.getState().socket;

    if (!socket) return;

    // Prevent duplicate listeners
    socket.off("newMessage");
    socket.off("messageReaction");

    // Listen for new messages
    socket.on("newMessage", (newMessage) => {
      const isMessageSentFromSelectedUser =
        String(newMessage.senderId) === String(selectedUser._id);

      if (!isMessageSentFromSelectedUser) return;

      const currentMessages = get().messages;

      set({ messages: [...currentMessages, newMessage] });

      if (get().isSoundEnabled) {
        const notificationSound = new Audio("/sounds/notification.mp3");

        notificationSound.currentTime = 0;

        notificationSound.play().catch((e) =>
          console.log("Audio play failed:", e)
        );
      }
    });

    // Listen for real-time reaction updates
    socket.on("messageReaction", (updatedMessage) => {
      set({
        messages: get().messages.map((msg) =>
          String(msg._id) === String(updatedMessage._id)
            ? updatedMessage
            : msg
        ),
      });
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;

    if (!socket) return;

    socket.off("newMessage");
    socket.off("messageReaction");
  },
}));
