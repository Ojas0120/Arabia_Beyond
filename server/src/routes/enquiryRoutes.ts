import { Router, Request, Response } from 'express';
import {
  createEnquiry,
  listEnquiries,
  updateEnquiry,
  recordCampaignVisit,
  getCampaignReport,
} from '../services/enquiryService';
import { requireAdmin } from '../controllers/adminController';

const router = Router();

// Public: submit a luxury holiday enquiry
router.post('/enquiries', (req: Request, res: Response) => {
  const { fullName, email, destination } = req.body || {};
  if (!fullName || !email || !destination) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, email address and preferred destination.',
    });
  }
  const enquiry = createEnquiry(req.body);
  return res.status(201).json({ success: true, enquiry });
});

// Public: record a campaign visit (non-blocking attribution for Tourism Board reporting)
router.post('/campaigns/visit', (req: Request, res: Response) => {
  const { campaignCode, source, medium, landingPath, visitedAt } = req.body || {};
  if (!campaignCode) {
    return res.status(400).json({ success: false, message: 'campaignCode is required' });
  }
  const visit = recordCampaignVisit({ campaignCode, source, medium, landingPath, visitedAt });
  return res.status(201).json({ success: true, visitId: visit.id });
});

// Admin-protected: list all enquiries and campaign attribution report
router.get('/admin/enquiries', requireAdmin, (_req: Request, res: Response) => {
  return res.json({ enquiries: listEnquiries() });
});

router.patch('/admin/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
  const id = String(req.params.id);
  const updated = updateEnquiry(id, req.body || {});
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Enquiry not found' });
  }
  return res.json({ success: true, enquiry: updated });
});

router.get('/admin/campaign-report', requireAdmin, (_req: Request, res: Response) => {
  return res.json(getCampaignReport());
});

export default router;
