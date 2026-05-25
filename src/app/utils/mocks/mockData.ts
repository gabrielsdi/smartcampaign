export type CampaignStatus = "active" | "paused" | "ended";

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  budgetTotal: number;
  budgetSpent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  createdAt: string;
  endDate: string;
}

export const mockCampaigns: Campaign[] = [
  {
    id: "camp_001",
    name: "Summer Sale - Mobile App",
    status: "active",
    budgetTotal: 5000,
    budgetSpent: 3250,
    impressions: 142500,
    clicks: 2840,
    conversions: 284,
    createdAt: "2024-06-01",
    endDate: "2025-08-31",
  },
  {
    id: "camp_002",
    name: "Brand Awareness - CTV",
    status: "active",
    budgetTotal: 12000,
    budgetSpent: 8900,
    impressions: 450000,
    clicks: 5400,
    conversions: 540,
    createdAt: "2024-05-15",
    endDate: "2025-12-31",
  },
  {
    id: "camp_003",
    name: "Retargeting - Desktop",
    status: "paused",
    budgetTotal: 3000,
    budgetSpent: 2100,
    impressions: 89000,
    clicks: 1780,
    conversions: 178,
    createdAt: "2024-07-10",
    endDate: "2025-09-10",
  },
  {
    id: "camp_004",
    name: "Q3 Performance Campaign",
    status: "ended",
    budgetTotal: 8000,
    budgetSpent: 8000,
    impressions: 320000,
    clicks: 6400,
    conversions: 512,
    createdAt: "2024-07-01",
    endDate: "2024-09-30",
  },
  {
    id: "camp_005",
    name: "Mobile Game Install",
    status: "active",
    budgetTotal: 15000,
    budgetSpent: 11250,
    impressions: 500000,
    clicks: 12500,
    conversions: 3750,
    createdAt: "2024-06-15",
    endDate: "2025-12-15",
  },
  {
    id: "camp_006",
    name: "Ecommerce - LATAM",
    status: "active",
    budgetTotal: 7500,
    budgetSpent: 4200,
    impressions: 210000,
    clicks: 3150,
    conversions: 252,
    createdAt: "2024-08-01",
    endDate: "2025-10-01",
  },
  {
    id: "camp_007",
    name: "Drive to Store - Madrid",
    status: "paused",
    budgetTotal: 4500,
    budgetSpent: 3600,
    impressions: 120000,
    clicks: 1800,
    conversions: 90,
    createdAt: "2024-07-20",
    endDate: "2025-08-20",
  },
  {
    id: "camp_008",
    name: "Video Ads - Entertainment",
    status: "ended",
    budgetTotal: 6000,
    budgetSpent: 6000,
    impressions: 280000,
    clicks: 4200,
    conversions: 336,
    createdAt: "2024-05-01",
    endDate: "2024-08-31",
  },
  {
    id: "camp_009",
    name: "Omnichannel Holiday 2024",
    status: "active",
    budgetTotal: 20000,
    budgetSpent: 18500,
    impressions: 850000,
    clicks: 18700,
    conversions: 1870,
    createdAt: "2024-10-01",
    endDate: "2025-01-31",
  },
  {
    id: "camp_010",
    name: "App Retention - Weekly Push",
    status: "active",
    budgetTotal: 2500,
    budgetSpent: 1800,
    impressions: 95000,
    clicks: 1425,
    conversions: 213,
    createdAt: "2024-08-15",
    endDate: "2025-11-15",
  },
];
