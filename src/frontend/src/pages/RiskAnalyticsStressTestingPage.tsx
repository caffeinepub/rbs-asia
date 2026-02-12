import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import { usePersonalization } from '../personalization/PersonalizationContext';

export default function RiskAnalyticsStressTestingPage() {
  const navigate = useNavigate();
  const { contentDepth } = usePersonalization();

  return (
    <div>
      <PageHero
        title="Risk Analytics & Stress Testing"
        subtitle="Advanced Analytics"
        description="Sophisticated scenario analysis, stress testing frameworks, and model risk management to support strategic decision-making."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Scenario Design & Analysis"
        description="Develop plausible and severe scenarios to assess resilience under adverse conditions."
        bullets={[
          'Historical scenarios: replaying past crises (2008, COVID-19, etc.)',
          'Hypothetical scenarios: forward-looking stress events',
          'Reverse stress testing: identifying scenarios that would cause failure',
          'Scenario narrative development and macroeconomic linkages',
        ]}
      />

      <ContentSection
        title="Stress Testing Frameworks"
        description="Comprehensive frameworks for enterprise-wide stress testing programs."
        className="bg-muted/30"
        bullets={[
          'Regulatory stress tests: CCAR, DFAST, EBA, and local requirements',
          'Internal stress testing: tailored to specific risk profile',
          'Capital adequacy assessment under stress',
          'Liquidity stress testing and contingency funding plans',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Stress Testing Methods"
          description="Sophisticated techniques for comprehensive stress testing."
          bullets={[
            'Multi-factor stress testing with correlated shocks',
            'Dynamic balance sheet modeling and management actions',
            'Second-order effects: feedback loops and contagion',
            'Climate stress testing and transition risk scenarios',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Sensitivity Analysis"
        description="Understand the impact of individual risk factor movements on portfolio value and risk metrics."
        className={contentDepth === 'advanced' ? 'bg-muted/30' : ''}
        bullets={[
          'Single-factor sensitivity: interest rates, FX, equity, credit spreads',
          'Multi-factor sensitivity and interaction effects',
          'Non-linear sensitivities and convexity',
          'Sensitivity-based hedging and risk mitigation',
        ]}
      />

      <ContentSection
        title="Model Risk Management"
        description="Identify, measure, and mitigate risks arising from model use and limitations."
        bullets={[
          'Model inventory and risk tiering',
          'Model validation: conceptual soundness, implementation, and performance',
          'Model limitations and uncertainty quantification',
          'Model monitoring and recalibration triggers',
        ]}
        className={contentDepth === 'advanced' ? '' : 'bg-muted/30'}
      />

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Backtesting & Validation"
          description="Rigorous testing to ensure models and risk measures are accurate and reliable."
          bullets={[
            'VaR backtesting: Kupiec, Christoffersen, and traffic light tests',
            'Model performance metrics: accuracy, stability, and discriminatory power',
            'Out-of-sample testing and cross-validation',
            'Benchmarking against industry models and peers',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Reporting & Decision Support"
        description="Translate analytical insights into actionable recommendations for management."
        bullets={[
          'Executive stress testing dashboards and summaries',
          'Capital planning and strategic decision support',
          'Risk-return optimization and portfolio rebalancing',
          'Regulatory reporting and disclosure requirements',
        ]}
      />

      <PersonalizedContent showFor={{ audience: ['executive'] }}>
        <ContentSection
          title="Strategic Applications"
          description="Leverage stress testing and analytics for strategic planning and capital allocation."
          bullets={[
            'Capital adequacy and dividend policy under stress',
            'Strategic business planning and risk appetite calibration',
            'M&A due diligence and integration risk assessment',
            'New product approval and risk-return evaluation',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Request a Stress Testing Workshop"
        description="We offer customized workshops to help your team design and implement effective stress testing programs."
        cta={{
          label: 'Contact Us',
          onClick: () => navigate({ to: '/contact' }),
        }}
        className="text-center"
      />
    </div>
  );
}
