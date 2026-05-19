const asyncHandler = require('express-async-handler');
const Complaint = require('../models/Complaint');
const { analyzeComplaint } = require('../services/ai.service');

exports.createComplaint = asyncHandler(async (req, res) => {
  const { name, email, title, description, category, location } = req.body;
  if (!name || !email || !title || !description || !category || !location) {
    res.status(400); throw new Error('All fields required');
  }
  let ai = {};
  try { ai = await analyzeComplaint({ title, description, category, location }); } catch (e) { console.error('AI fail:', e.message); }
  const c = await Complaint.create({
    name, email, title, description, category, location,
    aiPriority: ai.priority, aiDepartment: ai.department, aiSummary: ai.summary, aiResponse: ai.response,
    user: req.user?._id
  });
  res.status(201).json(c);
});

exports.getComplaints = asyncHandler(async (req, res) => {
  const { category, status, page = 1, limit = 10, sort = '-createdAt' } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Complaint.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Complaint.countDocuments(filter)
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

exports.getComplaint = asyncHandler(async (req, res) => {
  const c = await Complaint.findById(req.params.id);
  if (!c) { res.status(404); throw new Error('Not found'); }
  res.json(c);
});

exports.updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
  if (!allowed.includes(status)) { res.status(400); throw new Error('Invalid status'); }
  const c = await Complaint.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!c) { res.status(404); throw new Error('Not found'); }
  res.json(c);
});

exports.deleteComplaint = asyncHandler(async (req, res) => {
  const c = await Complaint.findByIdAndDelete(req.params.id);
  if (!c) { res.status(404); throw new Error('Not found'); }
  res.json({ message: 'Deleted' });
});

exports.searchByLocation = asyncHandler(async (req, res) => {
  const { location } = req.query;
  if (!location) { res.status(400); throw new Error('location query required'); }
  const items = await Complaint.find({ location: new RegExp(location, 'i') }).sort('-createdAt');
  res.json(items);
});

exports.stats = asyncHandler(async (_req, res) => {
  const [total, pending, inProgress, resolved, rejected, high] = await Promise.all([
    Complaint.countDocuments(),
    Complaint.countDocuments({ status: 'Pending' }),
    Complaint.countDocuments({ status: 'In Progress' }),
    Complaint.countDocuments({ status: 'Resolved' }),
    Complaint.countDocuments({ status: 'Rejected' }),
    Complaint.countDocuments({ aiPriority: /high/i })
  ]);
  const byCategory = await Complaint.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]);
  res.json({ total, pending, inProgress, resolved, rejected, high, byCategory });
});
