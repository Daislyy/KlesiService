import * as reactService from '../services/reactService.js';

export const reactToPost = async (req, res) => {
  try {
    const { id: postId } = req.params;
    const { reaction } = req.body;
    const userId = req.user.id;

    if (!['like', 'love', 'haha', 'wow', 'sad', 'angry'].includes(reaction)) {
      return res.status(400).json({ success: false, message: 'Invalid reaction type.' });
    }

    const result = await reactService.toggleReaction(postId, userId, reaction);
    const counts = await reactService.getReactionCounts(postId);

    return res.json({ 
      success: true, 
      message: `Reaction ${result.action}.`, 
      data: { ...result, counts } 
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getReactions = async (req, res) => {
  try {
    const { id: postId } = req.params;
    const counts = await reactService.getReactionCounts(postId);
    const userReaction = req.user ? await reactService.getUserReaction(postId, req.user.id) : null;

    return res.json({ 
      success: true, 
      data: { counts, userReaction } 
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
