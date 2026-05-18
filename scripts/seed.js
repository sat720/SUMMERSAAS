const mongoose = require('mongoose');

// We can just define schemas locally for the seed script to avoid importing Next.js specific TypeScript files.
const SaleSchema = new mongoose.Schema({
  amount: Number,
  description: String,
  customerName: String,
  date: { type: Date, default: Date.now },
}, { timestamps: true });

const ExpenseSchema = new mongoose.Schema({
  amount: Number,
  category: String,
  description: String,
  date: { type: Date, default: Date.now },
}, { timestamps: true });

const CustomerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  type: String,
  notes: String,
}, { timestamps: true });

const Sale = mongoose.models.Sale || mongoose.model('Sale', SaleSchema);
const Expense = mongoose.models.Expense || mongoose.model('Expense', ExpenseSchema);
const Customer = mongoose.models.Customer || mongoose.model('Customer', CustomerSchema);

const MONGODB_URI = "mongodb+srv://mladmin:shiva123@salescluster.8eiqewl.mongodb.net/vriddhi?retryWrites=true&w=majority";

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');

    // Clear existing data
    await Sale.deleteMany({});
    await Expense.deleteMany({});
    await Customer.deleteMany({});
    console.log('Cleared existing data.');

    // Insert Customers
    const customers = await Customer.insertMany([
      { name: 'Acme Corp', email: 'contact@acme.com', phone: '555-0100', type: 'Active' },
      { name: 'Globex Inc', email: 'hello@globex.com', phone: '555-0101', type: 'Active' },
      { name: 'Soylent Corp', email: 'sales@soylent.com', phone: '555-0102', type: 'Lead' },
      { name: 'Initech', email: 'info@initech.com', phone: '555-0103', type: 'Inactive' },
      { name: 'Stark Industries', email: 'tony@stark.com', phone: '555-0104', type: 'Lead' },
    ]);
    console.log(`Inserted ${customers.length} customers.`);

    // Insert Sales
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

    const sales = await Sale.insertMany([
      { amount: 1250.00, description: 'Website Redesign', customerName: 'Acme Corp', date: now },
      { amount: 800.00, description: 'SEO Consultation', customerName: 'Globex Inc', date: now },
      { amount: 450.00, description: 'Social Media Setup', customerName: 'Stark Industries', date: oneWeekAgo },
      { amount: 2100.00, description: 'E-commerce Integration', customerName: 'Acme Corp', date: twoWeeksAgo },
      { amount: 300.50, description: 'Monthly Maintenance', customerName: 'Globex Inc', date: twoWeeksAgo },
    ]);
    console.log(`Inserted ${sales.length} sales.`);

    // Insert Expenses
    const expenses = await Expense.insertMany([
      { amount: 250.00, category: 'Marketing', description: 'Google Ads Campaign', date: now },
      { amount: 150.00, category: 'Supplies', description: 'Office supplies & printer ink', date: now },
      { amount: 800.00, category: 'Rent', description: 'Coworking space monthly rent', date: oneWeekAgo },
      { amount: 120.00, category: 'Other', description: 'Software subscriptions', date: twoWeeksAgo },
      { amount: 500.00, category: 'Payroll', description: 'Freelancer payment', date: twoWeeksAgo },
    ]);
    console.log(`Inserted ${expenses.length} expenses.`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
