import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import ThreeAccent from '../components/three/ThreeAccent';
import { usePersonalization } from '../personalization/PersonalizationContext';

export default function InvestmentRiskPage() {
  const navigate = useNavigate();
  const { audience } = usePersonalization();

  const ctaLabel = audience === 'executive' ? 'Discuss Governance' : audience === 'investor' ? 'Request Consultation' : 'Explore Analytics';
  const ctaPath = audience === 'executive' ? '/governance' : audience === 'investor' ? '/contact' : '/analytics';

  return (
    <div>
      <PageHero
        title="Investment Risk Management"
        subtitle="Portfolio Risk"
        description="Comprehensive investment risk assessment covering portfolio construction, liquidity, concentration, and performance attribution."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Portfolio Construction Risk"
        description="Optimize portfolio allocation while managing risk-return tradeoffs and constraints."
        bullets={[
          'Asset allocation and diversification analysis',
          'Factor exposure and style drift monitoring',
          'Tracking error and active risk measurement',
          'Benchmark selection and performance attribution',
        ]}
      >
        <div className="mt-8">
          <ThreeAccent theme="investment" />
        </div>
      </ContentSection>

      <ContentSection
        title="Liquidity Risk Management"
        description="Ensure adequate liquidity to meet obligations under normal and stressed conditions."
        className="bg-muted/30"
        bullets={[
          'Liquidity coverage ratio (LCR) and net stable funding ratio (NSFR) monitoring',
          'Asset-liability matching and duration gap analysis',
          'Redemption risk modeling and stress testing',
          'Contingency funding plans and liquidity buffers',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Liquidity Modeling"
          description="Sophisticated techniques for measuring and managing liquidity risk."
          bullets={[
            'Bid-ask spread analysis and market depth assessment',
            'Liquidity-adjusted VaR (LVaR) incorporating liquidation costs',
            'Funding liquidity vs. market liquidity interactions',
            'Liquidity stress testing under multiple scenarios',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Concentration Risk"
        description="Identify and manage excessive exposures to single names, sectors, or geographies."
        className={audience === 'analyst' ? 'bg-muted/30' : ''}
        bullets={[
          'Single-name concentration limits and monitoring',
          'Sector and geographic diversification requirements',
          'Herfindahl-Hirschman Index (HHI) for portfolio concentration',
          'Correlation analysis and tail dependency modeling',
        ]}
      />

      <PersonalizedContent showFor={{ audience: ['investor', 'executive'] }}>
        <ContentSection
          title="Performance Attribution"
          description="Understand the drivers of portfolio returns and risk-adjusted performance."
          bullets={[
            'Brinson attribution: allocation, selection, and interaction effects',
            'Risk-adjusted return metrics: Sharpe, Sortino, Information Ratio',
            'Benchmark-relative performance and tracking error decomposition',
            'Factor-based attribution and style analysis',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Quantitative Methods"
          description="Advanced analytical techniques for investment risk measurement."
          bullets={[
            'Monte Carlo simulation for portfolio risk and scenario analysis',
            'Copula-based dependency modeling for tail risk',
            'Principal Component Analysis (PCA) for factor identification',
            'Extreme Value Theory (EVT) for tail risk estimation',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Next Steps"
        description={`Learn more about how we can help strengthen your investment risk framework.`}
        cta={{
          label: ctaLabel,
          onClick: () => navigate({ to: ctaPath }),
        }}
        className="text-center"
      />
    </div>
  );
}
