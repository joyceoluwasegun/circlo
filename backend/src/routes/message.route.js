import express from "express";
import {protectRoute} from "../middleware/auth.middleware.js";
import {
    getAllContacts, 
    getMessagesByUserId,
    sendMessage,
    getChatPartners,
    toggleReaction} from "../controllers/message.controller.js";
import {arcjetProtection} from "../middleware/arcjet.middleware.js";


const router = express.Router();
router.use(arcjetProtection, protectRoute);

router.get("/contacts", getAllContacts);
router.get("/chats",  getChatPartners);
router.get("/:id", getMessagesByUserId);
router.post("/send/:id", sendMessage);
router.patch("/reaction/:messageId", toggleReaction);
    
export default router;


