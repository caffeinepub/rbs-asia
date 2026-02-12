import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import { usePersonalization } from '../personalization/PersonalizationContext';

export default function RiskGovernanceFrameworkPage() {
  const navigate = useNavigate();
  const { contentDepth } = usePersonalization();

  return (
    <div>
      <PageHero
        title="Risk Governance & Framework"
        subtitle="Governance Excellence"
        description="Comprehensive governance structures, policies, and frameworks to ensure effective risk oversight and management."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Risk Appetite Framework"
        description="Define and articulate the level and types of risk your organization is willing to accept."
        bullets={[
          'Risk appetite statement aligned with strategic objectives',
          'Quantitative risk limits and qualitative risk preferences',
          'Risk capacity assessment and stress testing',
          'Cascading risk appetite to business units and risk categories',
        ]}
      />

      <ContentSection
        title="Risk Governance Structure"
        description="Establish clear roles, responsibilities, and accountability for risk management."
        className="bg-muted/30"
        bullets={[
          'Board Risk Committee charter and responsibilities',
          'Three lines of defense model: business, risk, and internal audit',
          'Chief Risk Officer (CRO) role and independence',
          'Risk management committee structure and escalation protocols',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Governance Topics"
          description="Sophisticated governance considerations for mature risk organizations."
          bullets={[
            'Risk culture assessment and behavioral risk management',
            'Emerging risk identification and horizon scanning',
            'Risk data aggregation and reporting (BCBS 239)',
            'Integration of ESG and climate risk into governance',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Policies & Procedures"
        description="Comprehensive policy framework covering all material risk categories."
        className={contentDepth === 'advanced' ? 'bg-muted/30' : ''}
        bullets={[
          'Risk management policy: overarching principles and standards',
          'Risk-specific policies: market, credit, liquidity, operational, etc.',
          'Policy governance: approval, review, and exception management',
          'Procedures and work instructions for day-to-day risk activities',
        ]}
      />

      <ContentSection
        title="Risk Reporting & MI"
        description="Timely, accurate, and actionable risk information for decision-makers."
        bullets={[
          'Board and executive risk dashboards',
          'Risk appetite monitoring and limit utilization',
          'Forward-looking risk indicators and early warnings',
          'Regulatory reporting and disclosure requirements',
        ]}
        className={contentDepth === 'advanced' ? '' : 'bg-muted/30'}
      />

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Control Testing & Assurance"
          description="Independent validation and testing of risk controls and processes."
          bullets={[
            'Risk control self-assessment (RCSA) frameworks',
            'Key risk indicators (KRIs) and control effectiveness testing',
            'Internal audit coordination and issue remediation',
            'External audit and regulatory examination readiness',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Model Governance"
        description="Robust framework for model development, validation, and ongoing monitoring."
        bullets={[
          'Model inventory and tiering based on materiality',
          'Model development standards and documentation requirements',
          'Independent model validation and challenge',
          'Model performance monitoring and recalibration triggers',
        ]}
      />

      <PersonalizedContent showFor={{ audience: ['executive'] }}>
        <ContentSection
          title="Board-Level Risk Oversight"
          description="Equip your board with the tools and information needed for effective risk oversight."
          bullets={[
            'Board risk education and training programs',
            'Risk appetite setting and annual review process',
            'Strategic risk discussions and scenario planning',
            'Crisis management and business continuity oversight',
          ]}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Assess Your Governance Maturity"
        description="We can help you evaluate your current governance framework and identify opportunities for enhancement."
        cta={{
          label: 'Request Assessment',
          onClick: () => navigate({ to: '/contact' }),
        }}
        className="text-center"
      />
    </div>
  );
}
