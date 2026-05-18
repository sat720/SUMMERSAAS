import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Sale from '@/models/Sale';

export async function GET() {
  try {
    await connectToDatabase();
    const sales = await Sale.find({}).sort({ date: -1 });
    return NextResponse.json({ success: true, data: sales });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch sales' }, { status: 400 });
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const sale = await Sale.create(body);
    return NextResponse.json({ success: true, data: sale }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to add sale' }, { status: 400 });
  }
}
