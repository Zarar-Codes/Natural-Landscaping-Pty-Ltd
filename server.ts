import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquirySubmission {
  id: string;
  receivedAt: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  projectLocation: string;
  projectType: string;
  estimatedRequirements: string;
  projectDescription: string;
  attachment?: {
    name: string;
    size: number;
    type: string;
  } | null;
}

const recentSubmissions: EnquirySubmission[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      webhookConfigured: Boolean(process.env.ENQUIRY_WEBHOOK_URL),
    });
  });

  app.post('/api/enquiry', async (req, res) => {
    const body = req.body ?? {};
    const fullName = String(body.fullName ?? '').trim();
    const companyName = String(body.companyName ?? '').trim();
    const workEmail = String(body.workEmail ?? '').trim();
    const phoneNumber = String(body.phoneNumber ?? '').trim();
    const projectLocation = String(body.projectLocation ?? '').trim();
    const projectType = String(body.projectType ?? '').trim();
    const estimatedRequirements = String(body.estimatedRequirements ?? '').trim();
    const projectDescription = String(body.projectDescription ?? '').trim();

    const errors: Record<string, string> = {};

    if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (companyName.length < 2) errors.companyName = 'Please enter your company or builder name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      errors.workEmail = 'Please enter a valid work email address.';
    }
    if (phoneNumber.replace(/[^0-9+]/g, '').length < 8) {
      errors.phoneNumber = 'Please enter a valid Australian contact phone number.';
    }
    if (projectLocation.length < 2) {
      errors.projectLocation = 'Please enter the suburb or project location.';
    }
    if (!projectType) {
      errors.projectType = 'Please select a primary project scope.';
    }
    if (projectDescription.length < 15) {
      errors.projectDescription = 'Please provide a brief overview of your project scope (minimum 15 characters).';
    }

    let attachmentMeta: EnquirySubmission['attachment'] = null;
    if (body.attachment && typeof body.attachment === 'object') {
      const attSize = Number(body.attachment.size ?? 0);
      const attName = String(body.attachment.name ?? '').trim();
      const attType = String(body.attachment.type ?? 'application/octet-stream').trim();

      if (attSize > 10 * 1024 * 1024) {
        errors.attachment = 'Plan attachment exceeds the 10 MB upload limit.';
      } else if (attName) {
        attachmentMeta = {
          name: attName,
          size: attSize,
          type: attType,
        };
      }
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields before submitting.',
        errors,
      });
      return;
    }

    const referenceId = `NL-${Date.now().toString(36).toUpperCase()}`;
    const record: EnquirySubmission = {
      id: referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      companyName,
      workEmail,
      phoneNumber,
      projectLocation,
      projectType,
      estimatedRequirements,
      projectDescription,
      attachment: attachmentMeta,
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

    if (webhookUrl) {
      try {
        const forwardRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });

        if (!forwardRes.ok) {
          throw new Error(`Webhook responded with ${forwardRes.status}`);
        }

        res.status(200).json({
          ok: true,
          delivered: true,
          referenceId,
          message:
            'Project enquiry transmitted to the Natural Landscaping estimating desk. For urgent tenders, call 02 4680 8654.',
        });
        return;
      } catch (err) {
        console.error('Enquiry forwarding failed:', err);
        res.status(502).json({
          ok: false,
          delivered: false,
          message:
            'We validated your enquiry, but the external mail relay is temporarily unavailable. Please call 02 4680 8654 directly.',
        });
        return;
      }
    }

    // Honest local validation mode when ENQUIRY_WEBHOOK_URL / SMTP is not configured
    recentSubmissions.unshift(record);
    if (recentSubmissions.length > 25) recentSubmissions.pop();

    res.status(200).json({
      ok: true,
      delivered: false,
      mode: 'demonstration_only',
      referenceId,
      message:
        'Form validation and payload capture succeeded in demonstration mode. Live email/CRM delivery is not yet connected to this preview—please configure ENQUIRY_WEBHOOK_URL (or SMTP) before production launch, or call 02 4680 8654 directly.',
      recordSummary: {
        referenceId,
        companyName,
        projectType,
        projectLocation,
        attachment: attachmentMeta?.name ?? null,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Natural Landscaping server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
