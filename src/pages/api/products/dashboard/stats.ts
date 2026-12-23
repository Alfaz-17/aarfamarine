import type { NextApiRequest, NextApiResponse } from 'next';
import connectToDatabase from '@/lib/db';
import { Product, Category, Brand, Order, Inquiry } from '@/lib/models';
import { getSession } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const session = await getSession(req);
    if (!session) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    await connectToDatabase();

    const [productCount, categoryCount, brandCount, orderCount, inquiryCount] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Brand.countDocuments(),
      Order.countDocuments(),
      Inquiry.countDocuments(),
    ]);

    res.status(200).json({
      products: productCount,
      categories: categoryCount,
      brands: brandCount,
      orders: orderCount,
      inquiries: inquiryCount,
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
