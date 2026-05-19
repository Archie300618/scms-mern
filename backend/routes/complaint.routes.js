const r = require('express').Router();
const c = require('../controllers/complaint.controller');
const { protect } = require('../middleware/auth.middleware');
r.get('/search', c.searchByLocation);
r.get('/stats', c.stats);
r.route('/').get(c.getComplaints).post(protect, c.createComplaint);
r.route('/:id').get(c.getComplaint).put(protect, c.updateComplaintStatus).delete(protect, c.deleteComplaint);
module.exports = r;
