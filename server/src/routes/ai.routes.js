const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const { AiConversation, AiMessage } = require('../models');

router.use(authenticate);

router.get('/conversations', async (req, res, next) => {
  try {
    const conversations = await AiConversation.findAll({ where: { userId: req.user.id }, order: [['id', 'DESC']] });
    res.json(conversations);
  } catch (err) { next(err); }
});

router.get('/conversations/:id/messages', async (req, res, next) => {
  try {
    const conversation = await AiConversation.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!conversation) return res.status(404).json({ message: 'Not found' });
    const messages = await AiMessage.findAll({ where: { conversationId: conversation.id }, order: [['id', 'ASC']] });
    res.json(messages);
  } catch (err) { next(err); }
});

router.post('/conversations', async (req, res, next) => {
  try {
    const conversation = await AiConversation.create({ userId: req.user.id, title: req.body.title || 'New conversation' });
    res.status(201).json(conversation);
  } catch (err) { next(err); }
});

router.post('/conversations/:id/messages', async (req, res, next) => {
  try {
    const conversation = await AiConversation.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!conversation) return res.status(404).json({ message: 'Not found' });
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'content is required' });

    const userMessage = await AiMessage.create({ conversationId: conversation.id, role: 'user', content });

    // Placeholder assistant reply. Wire this up to a real LLM provider to enable actual AI responses.
    const assistantMessage = await AiMessage.create({
      conversationId: conversation.id,
      role: 'assistant',
      content: `AI Assistant belum terhubung ke penyedia LLM. Pesan Anda: "${content}"`,
    });

    res.status(201).json({ userMessage, assistantMessage });
  } catch (err) { next(err); }
});

module.exports = router;
