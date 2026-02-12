import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import ThreeAccent from '../components/three/ThreeAccent';
import { usePersonalization } from '../personalization/PersonalizationContext';

export default function CreditRiskPage() {
  const navigate = useNavigate();
  const { audience } = usePersonalization();

  const ctaLabel = audience === 'executive' ? 'Review Governance Framework' : 'Contact Us';
  const ctaPath = audience === 'executive' ? '/governance' : '/contact';

  return (
    <div>
      <PageHero
        title="Credit Risk Management"
        subtitle="Credit Exposures"
        description="Comprehensive credit risk assessment covering PD/LGD/EAD modeling, underwriting, counterparty risk, and early warning systems."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Credit Risk Modeling: PD, LGD, EAD"
        description="Quantitative models for measuring probability of default, loss given default, and exposure at default."
        bullets={[
          'Probability of Default (PD) models using logistic regression, survival analysis, and machine learning',
          'Loss Given Default (LGD) estimation incorporating collateral and recovery rates',
          'Exposure at Default (EAD) modeling for revolving facilities and derivatives',
          'Through-the-cycle vs. point-in-time PD calibration',
        ]}
      >
        <div className="mt-8">
          <ThreeAccent theme="credit" />
        </div>
      </ContentSection>

      <ContentSection
        title="Underwriting & Credit Assessment"
        description="Robust frameworks for evaluating creditworthiness and making informed lending decisions."
        className="bg-muted/30"
        bullets={[
          'Credit scoring and rating methodologies',
          'Financial statement analysis and cash flow modeling',
          'Industry and sector risk assessment',
          'Covenant design and monitoring',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Credit Modeling"
          description="Sophisticated techniques for credit risk measurement and portfolio management."
          bullets={[
            'Structural models (Merton) and reduced-form models for default prediction',
            'Credit migration matrices and transition probabilities',
            'Credit portfolio models: CreditMetrics, CreditRisk+, and KMV',
            'Wrong-way risk and correlation in credit portfolios',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Counterparty Credit Risk"
        description="Manage credit risk arising from derivatives, securities financing, and trading activities."
        className={audience === 'analyst' ? 'bg-muted/30' : ''}
        bullets={[
          'Credit Valuation Adjustment (CVA) and Debit Valuation Adjustment (DVA)',
          'Potential Future Exposure (PFE) and Expected Positive Exposure (EPE)',
          'Collateral management and margin requirements',
          'Central clearing and bilateral netting arrangements',
        ]}
      />

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Credit Risk Mitigation"
          description="Techniques and instruments for reducing credit exposures."
          bullets={[
            'Collateral and guarantees: valuation and haircuts',
            'Credit derivatives: CDS, total return swaps, and credit-linked notes',
            'Loan syndication and risk transfer strategies',
            'Credit insurance and trade finance instruments',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Early Warning Indicators"
        description="Proactive monitoring systems to identify deteriorating credit quality before default."
        bullets={[
          'Financial ratio triggers: leverage, coverage, liquidity',
          'Market-based signals: CDS spreads, equity prices, bond yields',
          'Behavioral indicators: payment delays, covenant breaches',
          'Macroeconomic and industry stress indicators',
        ]}
        className={audience === 'analyst' ? '' : 'bg-muted/30'}
      />

      <PersonalizedContent showFor={{ audience: ['executive', 'risk-manager'] }}>
        <ContentSection
          title="Credit Risk Governance"
          description="Governance structures and policies for effective credit risk management."
          bullets={[
            'Credit Committee structure and decision-making authority',
            'Credit policy framework and risk appetite statements',
            'Independent credit review and loan loss provisioning',
            'Regulatory compliance: Basel III, IFRS 9, CECL',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Portfolio Management"
        description="Manage credit risk at the portfolio level to optimize risk-return and diversification."
        bullets={[
          'Concentration risk by obligor, sector, and geography',
          'Credit portfolio optimization and capital allocation',
          'Stress testing and scenario analysis for credit portfolios',
          'Expected Credit Loss (ECL) under IFRS 9 and CECL',
        ]}
        className={audience === 'executive' ? 'bg-muted/30' : ''}
      />

      <ContentSection
        title="Next Steps"
        description="Learn how we can strengthen your credit risk management framework."
        cta={{
          label: ctaLabel,
          onClick: () => navigate({ to: ctaPath }),
        }}
        className="text-center"
      />
    </div>
  );
}
