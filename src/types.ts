export interface BusinessLocation {
  id: string;
  lat: number;
  lng: number;
  type: 'grocery' | 'bakery' | 'pharmacy' | 'restaurant' | 'mobile' | 'service';
  name: string;
  demandScore: number;
  supplyScore: number;
}

export interface SimulationResult {
  dailyOrders: number;
  monthlyRevenue: number;
  riskScore: number;
  forecast: { month: string; revenue: number }[];
  aiAnalysis?: AIAnalysis;
}

export interface AIAnalysis {
  recommendedType: string;
  budgetRange: string;
  competitionLevel: 'Low' | 'Medium' | 'High';
  expectedRevenue: string;
  confidenceScore: number;
  strategy: string;
}
