import {
  listKnowledge,
  addKnowledge,
  deleteKnowledge,
} from "../../services/user/knowledge.service.js";

export async function listKnowledgeController(req, res) {
  const knowledgeBase = await listKnowledge(req.user._id);
  return res.status(200).json({ success: true, knowledgeBase });
}

export async function addKnowledgeController(req, res) {
  const { title, content } = req.body;
  const knowledgeBase = await addKnowledge(req.user._id, { title, content });
  return res.status(201).json({
    success: true,
    message: "Knowledge entry added",
    knowledgeBase,
  });
}

export async function deleteKnowledgeController(req, res) {
  const { entryId } = req.params;
  const knowledgeBase = await deleteKnowledge(req.user._id, entryId);
  return res.status(200).json({
    success: true,
    message: "Knowledge entry deleted",
    knowledgeBase,
  });
}