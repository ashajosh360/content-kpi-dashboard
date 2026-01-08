import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ContentPerformanceAnalytics from './pages/content-performance-analytics';
import DashboardOverview from './pages/dashboard-overview';
import ReportsAndExportCenter from './pages/reports-and-export-center';
import ROIAndRevenueAnalytics from './pages/roi-and-revenue-analytics';
import MultiPlatformContentTracking from './pages/multi-platform-content-tracking';
import AudienceEngagementAnalysis from './pages/audience-engagement-analysis';
import ContentOptimizationRecommendations from './pages/content-optimization-recommendations';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AudienceEngagementAnalysis />} />
        <Route path="/content-performance-analytics" element={<ContentPerformanceAnalytics />} />
        <Route path="/dashboard-overview" element={<DashboardOverview />} />
        <Route path="/reports-and-export-center" element={<ReportsAndExportCenter />} />
        <Route path="/roi-and-revenue-analytics" element={<ROIAndRevenueAnalytics />} />
        <Route path="/multi-platform-content-tracking" element={<MultiPlatformContentTracking />} />
        <Route path="/audience-engagement-analysis" element={<AudienceEngagementAnalysis />} />
        <Route path="/content-optimization-recommendations" element={<ContentOptimizationRecommendations />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
