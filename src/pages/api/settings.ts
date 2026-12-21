import type { NextApiRequest, NextApiResponse } from 'next';
import connectToDatabase from '@/lib/db';
import { Settings } from '@/lib/models';
import { getSession } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectToDatabase();

  if (req.method === 'GET') {
    try {
      const session = await getSession(req);
      if (!session) return res.status(401).json({ error: 'Unauthorized' });
      res.setHeader('Cache-Control', 'no-store');
      let settings = await Settings.findOne();
      if (!settings) {
        settings = await Settings.create({
          autoBackgroundRemoval: false,
          applyWatermark: true,
          watermarkText: 'Aarfa Marine Solutions',
          aiProvider: 'gemini',
          geminiModel: 'gemini-2.5-flash',
          groqModel: 'openai/gpt-oss-120b',
        });
      }
      return res.status(200).json({
        autoBackgroundRemoval: settings.autoBackgroundRemoval,
        applyWatermark: settings.applyWatermark,
        watermarkText: settings.watermarkText,
        aiProvider: settings.aiProvider === 'groq' ? 'groq' : 'gemini',
        geminiModel: settings.geminiModel || 'gemini-2.5-flash',
        groqModel: settings.groqModel || 'openai/gpt-oss-120b',
        hasGeminiApiKey: Boolean(settings.geminiApiKey || process.env.GEMINI_API_KEY),
        hasGroqApiKey: Boolean(settings.groqApiKey || process.env.GROQ_API_KEY),
      });
    } catch (error) {
      console.error('Settings GET error:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  if (req.method === 'POST') {
    try {
      const session = await getSession(req);
      if (!session) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const body = req.body || {};
      if (body.aiProvider !== undefined && !['gemini', 'groq'].includes(body.aiProvider)) {
        return res.status(400).json({ error: 'Choose Gemini or Groq as the AI provider.' });
      }
      const updates: Record<string, unknown> = {
        autoBackgroundRemoval: Boolean(body.autoBackgroundRemoval),
        applyWatermark: body.applyWatermark !== false,
        watermarkText: typeof body.watermarkText === 'string' ? body.watermarkText.slice(0, 120) : 'Aarfa Marine Solutions',
        aiProvider: body.aiProvider === 'groq' ? 'groq' : 'gemini',
        geminiModel: typeof body.geminiModel === 'string' ? body.geminiModel.trim().slice(0, 100) : 'gemini-2.5-flash',
        groqModel: typeof body.groqModel === 'string' ? body.groqModel.trim().slice(0, 100) : 'openai/gpt-oss-120b',
      };
      if (typeof body.geminiApiKey === 'string' && body.geminiApiKey.trim()) updates.geminiApiKey = body.geminiApiKey.trim();
      if (typeof body.groqApiKey === 'string' && body.groqApiKey.trim()) updates.groqApiKey = body.groqApiKey.trim();

      const settings = await Settings.findOneAndUpdate({}, { $set: updates }, { new: true, upsert: true, setDefaultsOnInsert: true });
      return res.status(200).json({
        autoBackgroundRemoval: settings.autoBackgroundRemoval,
        applyWatermark: settings.applyWatermark,
        watermarkText: settings.watermarkText,
        aiProvider: settings.aiProvider,
        geminiModel: settings.geminiModel,
        groqModel: settings.groqModel,
        hasGeminiApiKey: Boolean(settings.geminiApiKey || process.env.GEMINI_API_KEY),
        hasGroqApiKey: Boolean(settings.groqApiKey || process.env.GROQ_API_KEY),
      });
    } catch (error) {
      console.error('Settings POST error:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
