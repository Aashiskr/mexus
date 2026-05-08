// ─── Mock Data for Maxsas Admin Dashboard ───────────────────────────────────

export interface Call {
  id: string;
  caller: string;
  phone: string;
  tenant: string;
  duration: string;
  status: "completed" | "active" | "pending" | "failed";
  timestamp: string;
  type: "inbound" | "outbound";
  score: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  status: "qualified" | "contacted" | "converted" | "lost";
  value: number;
  source: string;
  lastContact: string;
  avatar: string;
}

export interface Tenant {
  id: string;
  name: string;
  plan: "starter" | "pro" | "enterprise";
  calls: number;
  maxCalls: number;
  revenue: number;
  agents: number;
  status: "active" | "inactive" | "trial";
  joinedDate: string;
  logo: string;
  color: string;
}

export interface ActivityItem {
  id: string;
  type: "call" | "lead" | "tenant" | "system";
  message: string;
  time: string;
  avatar?: string;
}

// ── Stats ──────────────────────────────────────────────────────────────────

export const statsData = [
  {
    id: "total-calls",
    label: "Total Calls",
    value: 48291,
    change: +12.4,
    icon: "Phone",
    color: "#00d4ff",
    sparkline: [30, 42, 38, 55, 48, 62, 70, 65, 80, 75, 88, 94],
  },
  {
    id: "active-leads",
    label: "Active Leads",
    value: 3847,
    change: +8.1,
    icon: "Users",
    color: "#7c3aed",
    sparkline: [20, 28, 25, 35, 30, 42, 38, 50, 45, 55, 60, 68],
  },
  {
    id: "tenants",
    label: "Tenants",
    value: 142,
    change: +3.2,
    icon: "Building2",
    color: "#10b981",
    sparkline: [100, 105, 108, 110, 115, 118, 122, 128, 132, 135, 138, 142],
  },
  {
    id: "revenue",
    label: "Revenue (MRR)",
    value: 284500,
    change: +18.7,
    icon: "DollarSign",
    color: "#f59e0b",
    prefix: "$",
    sparkline: [150, 175, 165, 200, 185, 220, 210, 240, 235, 255, 268, 284],
  },
];

// ── Calls ──────────────────────────────────────────────────────────────────

export const callsData: Call[] = [
  {
    id: "c001",
    caller: "Arjun Sharma",
    phone: "+91 98765 43210",
    tenant: "TechCorp India",
    duration: "4:32",
    status: "completed",
    timestamp: "2 min ago",
    type: "inbound",
    score: 92,
  },
  {
    id: "c002",
    caller: "Priya Patel",
    phone: "+91 87654 32109",
    tenant: "FinEdge Solutions",
    duration: "1:15",
    status: "active",
    timestamp: "Live",
    type: "outbound",
    score: 78,
  },
  {
    id: "c003",
    caller: "Ravi Kumar",
    phone: "+91 76543 21098",
    tenant: "HealthBridge",
    duration: "7:48",
    status: "completed",
    timestamp: "15 min ago",
    type: "inbound",
    score: 85,
  },
  {
    id: "c004",
    caller: "Sunita Mehta",
    phone: "+91 65432 10987",
    tenant: "EduNext",
    duration: "—",
    status: "failed",
    timestamp: "23 min ago",
    type: "inbound",
    score: 0,
  },
  {
    id: "c005",
    caller: "Vikram Singh",
    phone: "+91 54321 09876",
    tenant: "RetailPulse",
    duration: "2:05",
    status: "pending",
    timestamp: "31 min ago",
    type: "outbound",
    score: 61,
  },
  {
    id: "c006",
    caller: "Meena Iyer",
    phone: "+91 43210 98765",
    tenant: "LogiTrack",
    duration: "5:19",
    status: "completed",
    timestamp: "45 min ago",
    type: "inbound",
    score: 95,
  },
  {
    id: "c007",
    caller: "Aditya Bose",
    phone: "+91 32109 87654",
    tenant: "TechCorp India",
    duration: "3:41",
    status: "completed",
    timestamp: "1 hr ago",
    type: "outbound",
    score: 88,
  },
  {
    id: "c008",
    caller: "Kavya Reddy",
    phone: "+91 21098 76543",
    tenant: "AgriSmart",
    duration: "0:52",
    status: "failed",
    timestamp: "1.2 hr ago",
    type: "inbound",
    score: 0,
  },
];

// ── Leads ──────────────────────────────────────────────────────────────────

export const leadsData: Lead[] = [
  {
    id: "l001",
    name: "Rajesh Nair",
    email: "r.nair@apexventures.in",
    company: "Apex Ventures",
    status: "qualified",
    value: 48000,
    source: "LinkedIn",
    lastContact: "Today",
    avatar: "RN",
  },
  {
    id: "l002",
    name: "Ananya Gupta",
    email: "ananya@futureteach.io",
    company: "FutureTeach",
    status: "converted",
    value: 120000,
    source: "Cold Call",
    lastContact: "Yesterday",
    avatar: "AG",
  },
  {
    id: "l003",
    name: "Deepak Rao",
    email: "d.rao@swiftlogix.com",
    company: "SwiftLogix",
    status: "contacted",
    value: 65000,
    source: "Website",
    lastContact: "2 days ago",
    avatar: "DR",
  },
  {
    id: "l004",
    name: "Nisha Verma",
    email: "nisha@medpulse.health",
    company: "MedPulse",
    status: "lost",
    value: 32000,
    source: "Referral",
    lastContact: "5 days ago",
    avatar: "NV",
  },
  {
    id: "l005",
    name: "Karan Malhotra",
    email: "k.malhotra@zenithre.in",
    company: "Zenith Realty",
    status: "qualified",
    value: 250000,
    source: "LinkedIn",
    lastContact: "Today",
    avatar: "KM",
  },
];

// ── Tenants ────────────────────────────────────────────────────────────────

export const tenantsData: Tenant[] = [
  {
    id: "t001",
    name: "TechCorp India",
    plan: "enterprise",
    calls: 8420,
    maxCalls: 10000,
    revenue: 48000,
    agents: 12,
    status: "active",
    joinedDate: "Jan 2024",
    logo: "TC",
    color: "#00d4ff",
  },
  {
    id: "t002",
    name: "FinEdge Solutions",
    plan: "pro",
    calls: 3210,
    maxCalls: 5000,
    revenue: 18000,
    agents: 5,
    status: "active",
    joinedDate: "Mar 2024",
    logo: "FE",
    color: "#7c3aed",
  },
  {
    id: "t003",
    name: "HealthBridge",
    plan: "enterprise",
    calls: 9100,
    maxCalls: 10000,
    revenue: 52000,
    agents: 15,
    status: "active",
    joinedDate: "Nov 2023",
    logo: "HB",
    color: "#10b981",
  },
  {
    id: "t004",
    name: "EduNext",
    plan: "starter",
    calls: 420,
    maxCalls: 1000,
    revenue: 4200,
    agents: 2,
    status: "trial",
    joinedDate: "Apr 2025",
    logo: "EN",
    color: "#f59e0b",
  },
  {
    id: "t005",
    name: "RetailPulse",
    plan: "pro",
    calls: 4800,
    maxCalls: 5000,
    revenue: 22000,
    agents: 7,
    status: "active",
    joinedDate: "Feb 2024",
    logo: "RP",
    color: "#ec4899",
  },
  {
    id: "t006",
    name: "LogiTrack",
    plan: "pro",
    calls: 2100,
    maxCalls: 5000,
    revenue: 16000,
    agents: 4,
    status: "inactive",
    joinedDate: "Jun 2024",
    logo: "LT",
    color: "#64748b",
  },
];

// ── Revenue Chart ──────────────────────────────────────────────────────────

export const revenueData = [
  { month: "Jan", revenue: 148000, calls: 28000 },
  { month: "Feb", revenue: 162000, calls: 31000 },
  { month: "Mar", revenue: 155000, calls: 29500 },
  { month: "Apr", revenue: 185000, calls: 35000 },
  { month: "May", revenue: 178000, calls: 33000 },
  { month: "Jun", revenue: 210000, calls: 39000 },
  { month: "Jul", revenue: 225000, calls: 42000 },
  { month: "Aug", revenue: 240000, calls: 44000 },
  { month: "Sep", revenue: 235000, calls: 43500 },
  { month: "Oct", revenue: 258000, calls: 47000 },
  { month: "Nov", revenue: 271000, calls: 49000 },
  { month: "Dec", revenue: 284500, calls: 51000 },
];

// ── Activity ───────────────────────────────────────────────────────────────

export const activityData: ActivityItem[] = [
  {
    id: "a001",
    type: "call",
    message: "Arjun Sharma completed a 4m call with TechCorp AI agent",
    time: "2 min ago",
    avatar: "AS",
  },
  {
    id: "a002",
    type: "lead",
    message: "New lead Karan Malhotra qualified — ₹2.5L deal value",
    time: "8 min ago",
    avatar: "KM",
  },
  {
    id: "a003",
    type: "tenant",
    message: "EduNext started a 14-day free trial",
    time: "1 hr ago",
    avatar: "EN",
  },
  {
    id: "a004",
    type: "call",
    message: "HealthBridge agent handled 9,100 calls this month — 91% capacity",
    time: "2 hr ago",
    avatar: "HB",
  },
  {
    id: "a005",
    type: "system",
    message: "System upgrade completed — latency reduced by 18%",
    time: "3 hr ago",
  },
  {
    id: "a006",
    type: "lead",
    message: "Ananya Gupta converted to Enterprise plan — ₹1.2L revenue",
    time: "5 hr ago",
    avatar: "AG",
  },
];

// ── Call Volume by Hour ────────────────────────────────────────────────────

export const callVolumeData = [
  { hour: "00", calls: 12 },
  { hour: "02", calls: 8 },
  { hour: "04", calls: 5 },
  { hour: "06", calls: 22 },
  { hour: "08", calls: 85 },
  { hour: "10", calls: 142 },
  { hour: "12", calls: 168 },
  { hour: "14", calls: 195 },
  { hour: "16", calls: 178 },
  { hour: "18", calls: 134 },
  { hour: "20", calls: 88 },
  { hour: "22", calls: 45 },
];
