import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import ThreeAccent from '../components/three/ThreeAccent';
import { usePersonalization } from '../personalization/PersonalizationContext';

export default function MarketRiskPage() {
  const navigate = useNavigate();
  const { audience } = usePersonalization();

  const ctaLabel = audience === 'executive' ? 'Review Governance' : 'Explore Stress Testing';
  const ctaPath = audience === 'executive' ? '/governance' : '/analytics';

  return (
    <div>
      <PageHero
        title="Market Risk Management"
        subtitle="Market Exposures"
        description="Comprehensive market risk measurement and management covering VaR, sensitivities, hedging, and limits."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Value-at-Risk (VaR) & Expected Shortfall"
        description="Industry-standard metrics for quantifying market risk exposures."
        bullets={[
          'Historical simulation, parametric, and Monte Carlo VaR methods',
          'Expected Shortfall (ES) / Conditional VaR for tail risk',
          'Backtesting and model validation frameworks',
          'VaR decomposition by asset class, desk, and risk factor',
        ]}
      >
        <div className="mt-8">
          <ThreeAccent theme="market" />
        </div>
      </ContentSection>

      <ContentSection
        title="Sensitivity Analysis & Greeks"
        description="Measure and manage exposures to key market risk factors."
        className="bg-muted/30"
        bullets={[
          'Delta, gamma, vega, theta, and rho for options portfolios',
          'Duration and convexity for fixed income portfolios',
          'Beta and factor sensitivities for equity portfolios',
          'Scenario analysis and stress testing of key risk factors',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Greeks Management"
          description="Sophisticated techniques for managing option sensitivities and non-linear risks."
          bullets={[
            'Cross-gamma and correlation risk in multi-asset portfolios',
            'Vanna and volga for volatility surface risk',
            'Dynamic hedging strategies and rebalancing optimization',
            'Greeks aggregation and netting across trading desks',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Hedging Strategies"
        description="Design and implement effective hedging programs to mitigate market risk."
        className={audience === 'analyst' ? 'bg-muted/30' : ''}
        bullets={[
          'Static vs. dynamic hedging approaches',
          'Hedge effectiveness testing and accounting considerations',
          'Basis risk and hedge slippage management',
          'Cost-benefit analysis of hedging programs',
        ]}
      />

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Market Risk Models"
          description="Quantitative models for measuring and forecasting market risk."
          bullets={[
            'GARCH and stochastic volatility models for volatility forecasting',
            'Copula models for dependency and tail risk',
            'Jump-diffusion models for capturing extreme events',
            'Regime-switching models for changing market conditions',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Limits & Controls"
        description="Establish and monitor market risk limits to ensure risk-taking remains within appetite."
        bullets={[
          'VaR limits by desk, asset class, and legal entity',
          'Stop-loss limits and drawdown controls',
          'Concentration limits for single issuers and sectors',
          'Escalation procedures and limit breach protocols',
        ]}
        className={audience === 'analyst' ? '' : 'bg-muted/30'}
      />

      <PersonalizedContent showFor={{ audience: ['executive', 'risk-manager'] }}>
        <ContentSection
          title="Market Risk Governance"
          description="Governance structures and oversight for market risk management."
          bullets={[
            'Market Risk Committee charter and responsibilities',
            'Three lines of defense model for market risk',
            'Independent price verification and model validation',
            'Regulatory reporting: FRTB, Basel III, and local requirements',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Next Steps"
        description="Discover how we can enhance your market risk management capabilities."
        cta={{
          label: ctaLabel,
          onClick: () => navigate({ to: ctaPath }),
        }}
        className="text-center"
      />
    </div>
  );
}
