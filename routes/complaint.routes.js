import express from 'express';

import{
    getAllComplaints,
    createComplaint,
    resolveComplaint,
    deleteComplaint
}  from '../controller/complaint.controller.js';

import authmiddleware from '../middleware/auth.middleware.js';

const router=express.Router();

router.get('/',getAllComplaints);
router.post('/',createComplaint);
router.put('/:id/resolve',authmiddleware,resolveComplaint);
router.delete('/:id',authmiddleware,deleteComplaint);

export default router;