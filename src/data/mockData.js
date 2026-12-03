// Mock data for the SRS Roofing Smart CRM frontend prototype.
// All values are illustrative; no backend is connected.

export const currentUser = {
  name: 'Ramesh Kumar',
  role: 'Sales Manager',
  email: 'ramesh@srsroofing.in',
  initials: 'RK',
};

export const kpis = [
  { id: 'total', title: 'Total Leads', value: 1284, change: 12.4, prev: 'vs 1,142 last month', icon: 'Users', spark: [30, 34, 32, 38, 41, 39, 46] },
  { id: 'new', title: 'New Enquiries', value: 186, change: 8.1, prev: 'vs 172 last month', icon: 'Inbox', spark: [12, 15, 14, 18, 16, 20, 22] },
  { id: 'converted', title: 'Converted Leads', value: 342, change: 15.6, prev: 'vs 296 last month', icon: 'BadgeCheck', spark: [8, 10, 11, 10, 13, 14, 16] },
  { id: 'lost', title: 'Lost Leads', value: 74, change: -6.3, prev: 'vs 79 last month', icon: 'UserX', spark: [6, 5, 7, 5, 4, 5, 4], inverse: true },
  { id: 'pending', title: 'Pending Follow-ups', value: 58, change: 4.2, prev: 'vs 56 last week', icon: 'CalendarClock', spark: [9, 8, 10, 9, 11, 10, 12], inverse: true },
  { id: 'sales', title: 'Total Sales', value: 4865000, change: 18.9, prev: 'vs ₹40.9L last month', icon: 'IndianRupee', spark: [22, 26, 25, 30, 33, 36, 41], currency: true },
];

export const leadTrends = {
  daily: [
    { label: 'Mon', total: 48, new: 22, converted: 9 },
    { label: 'Tue', total: 56, new: 27, converted: 12 },
    { label: 'Wed', total: 51, new: 24, converted: 10 },
    { label: 'Thu', total: 63, new: 31, converted: 14 },
    { label: 'Fri', total: 70, new: 33, converted: 17 },
    { label: 'Sat', total: 58, new: 26, converted: 13 },
    { label: 'Sun', total: 34, new: 15, converted: 7 },
  ],
  weekly: [
    { label: 'W1', total: 268, new: 121, converted: 61 },
    { label: 'W2', total: 302, new: 140, converted: 72 },
    { label: 'W3', total: 287, new: 128, converted: 70 },
    { label: 'W4', total: 334, new: 156, converted: 84 },
    { label: 'W5', total: 361, new: 168, converted: 93 },
    { label: 'W6', total: 349, new: 159, converted: 88 },
  ],
  monthly: [
    { label: 'Jul', total: 920, new: 410, converted: 214 },
    { label: 'Aug', total: 1004, new: 452, converted: 236 },
    { label: 'Sep', total: 968, new: 431, converted: 241 },
    { label: 'Oct', total: 1098, new: 489, converted: 279 },
    { label: 'Nov', total: 1142, new: 502, converted: 296 },
    { label: 'Dec', total: 1284, new: 566, converted: 342 },
  ],
};

export const leadSources = [
  { name: 'Website', value: 312 },
  { name: 'WhatsApp', value: 286 },
  { name: 'Phone Calls', value: 241 },
  { name: 'Facebook', value: 168 },
  { name: 'Instagram', value: 132 },
  { name: 'Walk-ins', value: 94 },
  { name: 'Other Sources', value: 51 },
];

export const pipelineStages = [
  { stage: 'New', count: 186, value: 1240000 },
  { stage: 'Contacted', count: 154, value: 1080000 },
  { stage: 'Requirement Collected', count: 121, value: 945000 },
  { stage: 'Quotation Sent', count: 96, value: 1620000 },
  { stage: 'Negotiation', count: 58, value: 1130000 },
  { stage: 'Order Confirmed', count: 41, value: 980000 },
  { stage: 'Completed', count: 302, value: 3885000 },
  { stage: 'Lost', count: 74, value: 0 },
];

export const employees = ['Priya S.', 'Karthik R.', 'Divya M.', 'Arun V.', 'Meena L.'];

// Follow-up dates are relative to "today" so the overdue/today/upcoming tabs always have data.
const day = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const followUps = [
  { id: 'F-101', customer: 'Sri Murugan Constructions', phone: '+91 98431 22045', status: 'Quotation Sent', assignee: 'Priya S.', date: day(-2), priority: 'High' },
  { id: 'F-102', customer: 'Lakshmi Agro Warehouses', phone: '+91 94433 81920', status: 'Negotiation', assignee: 'Karthik R.', date: day(-1), priority: 'High' },
  { id: 'F-103', customer: 'Anand Poultry Farms', phone: '+91 90037 44518', status: 'Contacted', assignee: 'Divya M.', date: day(-3), priority: 'Medium' },
  { id: 'F-104', customer: 'Velan Textiles', phone: '+91 97890 12763', status: 'Requirement Collected', assignee: 'Arun V.', date: day(0), priority: 'High' },
  { id: 'F-105', customer: 'KPR Industrial Shed', phone: '+91 99406 55821', status: 'Quotation Sent', assignee: 'Priya S.', date: day(0), priority: 'Medium' },
  { id: 'F-106', customer: 'Selvam Residence', phone: '+91 96262 03418', status: 'New', assignee: 'Meena L.', date: day(0), priority: 'Low' },
  { id: 'F-107', customer: 'Green Valley School', phone: '+91 93445 77102', status: 'Negotiation', assignee: 'Karthik R.', date: day(1), priority: 'High' },
  { id: 'F-108', customer: 'Bharath Auto Works', phone: '+91 98652 41390', status: 'Contacted', assignee: 'Divya M.', date: day(2), priority: 'Medium' },
  { id: 'F-109', customer: 'Sakthi Cold Storage', phone: '+91 95002 66847', status: 'Requirement Collected', assignee: 'Arun V.', date: day(3), priority: 'Low' },
];

export const recentEnquiries = [
  { id: 'E-2041', name: 'Mohan Raj', phone: '+91 98940 21573', email: 'mohan.raj@gmail.com', source: 'WhatsApp', product: 'Colour Coated Roofing Sheets', date: day(0), status: 'New' },
  { id: 'E-2040', name: 'Kavitha Builders', phone: '+91 94860 33119', email: 'info@kavithabuilders.in', source: 'Website', product: 'PUF Insulated Panels', date: day(0), status: 'Contacted' },
  { id: 'E-2039', name: 'Suresh Farms', phone: '+91 90804 71256', email: 'suresh.farms@yahoo.com', source: 'Phone Calls', product: 'Galvalume Sheets', date: day(-1), status: 'Requirement Collected' },
  { id: 'E-2038', name: 'Arul Engineering', phone: '+91 97510 88024', email: 'arul.eng@gmail.com', source: 'Facebook', product: 'Purlins & C-Sections', date: day(-1), status: 'Quotation Sent' },
  { id: 'E-2037', name: 'Dhanam Weaving Mill', phone: '+91 96009 14537', email: 'dhanam.mill@gmail.com', source: 'Instagram', product: 'Polycarbonate Skylights', date: day(-2), status: 'Negotiation' },
  { id: 'E-2036', name: 'Ravi Kumar', phone: '+91 93617 50982', email: 'ravi.k@outlook.com', source: 'Walk-ins', product: 'Ridge Caps & Accessories', date: day(-2), status: 'New' },
];

export const salesSummary = {
  revenue: 4865000,
  revenueChange: 18.9,
  confirmedOrders: 41,
  ordersChange: 9.3,
  pendingQuotations: 96,
  quotationsValue: 1620000,
};

export const monthlySales = [
  { month: 'Jan', sales: 28.4, target: 30 },
  { month: 'Feb', sales: 31.2, target: 30 },
  { month: 'Mar', sales: 35.8, target: 32 },
  { month: 'Apr', sales: 29.6, target: 32 },
  { month: 'May', sales: 33.1, target: 34 },
  { month: 'Jun', sales: 38.7, target: 34 },
  { month: 'Jul', sales: 36.2, target: 36 },
  { month: 'Aug', sales: 41.5, target: 36 },
  { month: 'Sep', sales: 39.4, target: 38 },
  { month: 'Oct', sales: 44.8, target: 40 },
  { month: 'Nov', sales: 40.9, target: 42 },
  { month: 'Dec', sales: 48.7, target: 44 },
];

export const employeePerformance = [
  { name: 'Priya S.', deals: 14, revenue: 1420000, target: 1300000 },
  { name: 'Karthik R.', deals: 11, revenue: 1185000, target: 1200000 },
  { name: 'Divya M.', deals: 9, revenue: 940000, target: 1000000 },
  { name: 'Arun V.', deals: 8, revenue: 812000, target: 900000 },
  { name: 'Meena L.', deals: 6, revenue: 508000, target: 700000 },
];

export const activities = [
  { id: 1, type: 'order', title: 'Order confirmed', desc: 'Lakshmi Agro Warehouses · 2,400 sq.ft Galvalume', who: 'Karthik R.', time: '12 min ago' },
  { id: 2, type: 'quotation', title: 'Quotation generated', desc: 'QT-1187 for Sri Murugan Constructions · ₹3,84,500', who: 'Priya S.', time: '45 min ago' },
  { id: 3, type: 'followup', title: 'Follow-up completed', desc: 'Velan Textiles · site visit scheduled', who: 'Arun V.', time: '1 hr ago' },
  { id: 4, type: 'contact', title: 'Customer contacted', desc: 'Green Valley School · call, 6 min', who: 'Divya M.', time: '2 hrs ago' },
  { id: 5, type: 'lead', title: 'New lead created', desc: 'Mohan Raj via WhatsApp · Colour Coated Sheets', who: 'System', time: '3 hrs ago' },
];

export const notifications = [
  { id: 1, title: '3 follow-ups are overdue', desc: 'Sri Murugan Constructions and 2 others', time: '5m', unread: true },
  { id: 2, title: 'New WhatsApp enquiry', desc: 'Mohan Raj asked about colour coated sheets', time: '18m', unread: true },
  { id: 3, title: 'Quotation QT-1184 viewed', desc: 'KPR Industrial Shed opened the PDF', time: '1h', unread: true },
  { id: 4, title: 'Order ORD-562 dispatched', desc: 'Delivery to Erode, expected tomorrow', time: '4h', unread: false },
];
