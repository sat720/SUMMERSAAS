import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import connectToDatabase from '@/lib/mongodb';
import Sale from '@/models/Sale';
import Expense from '@/models/Expense';
import Customer from '@/models/Customer';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Fetch data for context
    const sales = await Sale.find({}).sort({ date: -1 }).limit(10);
    const expenses = await Expense.find({}).sort({ date: -1 }).limit(10);
    const customers = await Customer.countDocuments();
    const leads = await Customer.countDocuments({ type: 'Lead' });

    const totalSales = sales.reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    const prompt = `
      You are an AI business advisor for an MSME. Analyze the following data and provide 3 brief, actionable growth tips.
      
      Recent Data Context:
      - Total Recent Sales: $${totalSales}
      - Total Recent Expenses: $${totalExpenses}
      - Total Customers: ${customers}
      - Total Leads: ${leads}
      
      Format the output as a JSON array of strings. Do not use markdown blocks, just raw JSON.
      Example: ["Tip 1", "Tip 2", "Tip 3"]
    `;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    let insights = [];
    try {
      const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      insights = JSON.parse(cleanJson);
    } catch (e) {
      insights = ["Focus on converting your existing leads.", "Review recent expenses to find cost-saving opportunities.", "Implement a customer loyalty program to boost repeat sales."];
    }

    return NextResponse.json({ success: true, data: insights });
  } catch (error) {
    console.error('AI Insight Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to generate insights' }, { status: 400 });
  }
}
