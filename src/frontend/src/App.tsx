import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { PersonalizationProvider } from './personalization/PersonalizationContext';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RiskServicesOverviewPage from './pages/RiskServicesOverviewPage';
import InvestmentRiskPage from './pages/InvestmentRiskPage';
import MarketRiskPage from './pages/MarketRiskPage';
import CreditRiskPage from './pages/CreditRiskPage';
import RiskGovernanceFrameworkPage from './pages/RiskGovernanceFrameworkPage';
import RiskAnalyticsStressTestingPage from './pages/RiskAnalyticsStressTestingPage';
import InsightsResourcesPage from './pages/InsightsResourcesPage';
import ContactPage from './pages/ContactPage';

const rootRoute = createRootRoute({
  component: SiteLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: RiskServicesOverviewPage,
});

const investmentRiskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/investment-risk',
  component: InvestmentRiskPage,
});

const marketRiskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/market-risk',
  component: MarketRiskPage,
});

const creditRiskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/credit-risk',
  component: CreditRiskPage,
});

const governanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/governance',
  component: RiskGovernanceFrameworkPage,
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: RiskAnalyticsStressTestingPage,
});

const insightsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/insights',
  component: InsightsResourcesPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  servicesRoute,
  investmentRiskRoute,
  marketRiskRoute,
  creditRiskRoute,
  governanceRoute,
  analyticsRoute,
  insightsRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <PersonalizationProvider>
        <RouterProvider router={router} />
      </PersonalizationProvider>
    </ThemeProvider>
  );
}
