import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import { usePersonalization } from '../personalization/PersonalizationContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Shield, Users, BarChart3, FileCheck, Lightbulb } from 'lucide-react';

export default function RiskServicesOverviewPage() {
  const navigate = useNavigate();
  const { riskFocusAreas, contentDepth } = usePersonalization();

  const priorityServices = [
    riskFocusAreas.includes('investment') && {
      icon: TrendingUp,
      title: 'Investment Risk',
      description: 'Portfolio construction, liquidity, and concentration risk',
      path: '/investment-risk',
    },
    riskFocusAreas.includes('market') && {
      icon: Shield,
      title: 'Market Risk',
      description: 'VaR, sensitivities, hedging, and market limits',
      path: '/market-risk',
    },
    riskFocusAreas.includes('credit') && {
      icon: Users,
      title: 'Credit Risk',
      description: 'PD/LGD/EAD, underwriting, and counterparty risk',
      path: '/credit-risk',
    },
  ].filter(Boolean);

  return (
    <div>
      <PageHero
        title="Risk Management Services"
        subtitle="Comprehensive Solutions"
        description="End-to-end risk management services covering investment, market, and credit risk domains."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      {priorityServices.length > 0 && (
        <ContentSection
          title="Your Priority Areas"
          description="Based on your preferences, here are the services most relevant to you."
          className="bg-muted/30"
        >
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {priorityServices.map((service: any) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.path}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate({ to: service.path })}
                >
                  <CardHeader>
                    <Icon className="h-10 w-10 text-primary mb-2" />
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </ContentSection>
      )}

      <ContentSection
        title="Core Service Pillars"
        description="Our comprehensive suite of risk management services."
      >
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/investment-risk' })}>
            <CardHeader>
              <TrendingUp className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Investment Risk</CardTitle>
              <CardDescription>
                Portfolio risk assessment, liquidity management, and concentration analysis
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/market-risk' })}>
            <CardHeader>
              <Shield className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Market Risk</CardTitle>
              <CardDescription>
                VaR/ES modeling, sensitivity analysis, and hedging strategies
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/credit-risk' })}>
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Credit Risk</CardTitle>
              <CardDescription>
                Credit modeling, underwriting, and counterparty risk management
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/governance' })}>
            <CardHeader>
              <FileCheck className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Risk Governance</CardTitle>
              <CardDescription>
                Frameworks, policies, committees, and risk appetite design
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/analytics' })}>
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Analytics & Stress Testing</CardTitle>
              <CardDescription>
                Scenario analysis, stress testing, and model risk management
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/insights' })}>
            <CardHeader>
              <Lightbulb className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Insights & Resources</CardTitle>
              <CardDescription>
                Thought leadership, frameworks, and best practices
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </ContentSection>

      <ContentSection
        title="Our Delivery Model"
        description="Flexible engagement models tailored to your needs."
        className="bg-muted/30"
        bullets={[
          'Advisory & Consulting: Strategic guidance and framework design',
          'Implementation Support: Hands-on deployment of risk systems and processes',
          'Interim Management: Experienced risk leaders on an interim basis',
          'Training & Capability Building: Upskilling your team on risk methodologies',
          'Ongoing Support: Continuous monitoring, validation, and refinement',
        ]}
      />

      <PersonalizedContent showFor={{ depth: ['advanced'] }}>
        <ContentSection
          title="Advanced Methodologies"
          description="For organizations seeking sophisticated risk measurement and management techniques."
          bullets={[
            'Monte Carlo simulation for portfolio risk and scenario analysis',
            'Machine learning for early warning indicators and anomaly detection',
            'Copula-based dependency modeling for tail risk assessment',
            'Dynamic hedging strategies and Greeks management',
            'Reverse stress testing and capital adequacy assessment',
          ]}
        />
      </PersonalizedContent>

      <ContentSection
        title="Expected Outcomes"
        description="What you can expect from partnering with RBS.ASIA."
        className={contentDepth === 'advanced' ? '' : 'bg-muted/30'}
      >
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Enhanced Risk Visibility</h3>
            <p className="text-muted-foreground">
              Comprehensive dashboards and reporting that provide real-time insights into your risk exposures.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Regulatory Confidence</h3>
            <p className="text-muted-foreground">
              Frameworks and documentation that meet or exceed regulatory expectations and audit requirements.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Improved Decision-Making</h3>
            <p className="text-muted-foreground">
              Risk-adjusted performance metrics and scenario analysis to inform strategic choices.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
            <p className="text-muted-foreground">
              Streamlined processes, automated controls, and reduced manual intervention.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection
        title="Engagement Steps"
        description="Our proven process for delivering value quickly and sustainably."
        bullets={[
          '1. Initial Consultation: Understand your needs, challenges, and objectives',
          '2. Diagnostic Assessment: Evaluate current state and identify gaps',
          '3. Solution Design: Develop tailored frameworks and methodologies',
          '4. Implementation: Deploy systems, processes, and controls',
          '5. Validation & Testing: Ensure accuracy and regulatory compliance',
          '6. Training & Handover: Transfer knowledge to your team',
          '7. Ongoing Support: Continuous improvement and adaptation',
        ]}
        cta={{
          label: 'Start a Conversation',
          onClick: () => navigate({ to: '/contact' }),
        }}
      />
    </div>
  );
}
