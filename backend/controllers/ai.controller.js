const asyncHandler = require('express-async-handler');
const { analyzeComplaint } = require('../services/ai.service');
exports.analyze = asyncHandler(async (req, res) => {
  const result = await analyzeComplaint(req.body);
  res.json(result);
});
