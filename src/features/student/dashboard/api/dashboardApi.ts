import { mockDashboard } from "../data/mock-dashboard";
import type { StudentDashboard } from "../types/dashboard.types";

/**
 * Mock service — replace getOverview with your backend request when integrating.
 */
export const dashboardApi = {
  async getOverview(): Promise<StudentDashboard> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return mockDashboard;
  },
};
