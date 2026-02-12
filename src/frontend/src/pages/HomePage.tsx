import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import HomeHeroScene from '../components/three/HomeHeroScene';
import HomeMessageCarousel from '../components/home/HomeMessageCarousel';
import RecommendedNextLinks from '../components/personalization/RecommendedNextLinks';
import PersonalizedContent from '../components/personalization/PersonalizedContent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, TrendingUp, Users } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <HomeHeroScene />
        <div className="container relative z-10">
          <PageHero
            title="Financial Risk Management Excellence"
            subtitle="RBS.ASIA"
            description="Comprehensive risk management solutions for investment, market, and credit risk. Empowering institutions with advanced analytics, governance frameworks, and strategic insights."
            primaryCta={{
              label: 'Personalize Your Experience',
              onClick: () => {
                const dialog = document.querySelector('[role="dialog"]');
                if (dialog) {
                  const trigger = document.querySelector('[data-personalize-trigger]');
                  if (trigger instanceof HTMLElement) trigger.click();
                }
              },
            }}
            secondaryCta={{
              label: 'Explore Services',
              onClick: () => navigate({ to: '/services' }),
            }}
          />
        </div>
      </section>

      <section className="py-16 bg-muted/20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose RBS.ASIA</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how our expertise transforms risk management into a strategic advantage
            </p>
          </div>
          <HomeMessageCarousel />
        </div>
      </section>

      <ContentSection
        title="Comprehensive Risk Solutions"
        description="We deliver end-to-end risk management services tailored to your organization's unique needs and risk profile."
        className="bg-muted/30"
      >
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/investment-risk' })}>
            <CardHeader>
              <TrendingUp className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Investment Risk</CardTitle>
              <CardDescription>
                Portfolio construction, liquidity management, and concentration risk analysis
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/market-risk' })}>
            <CardHeader>
              <Shield className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Market Risk</CardTitle>
              <CardDescription>
                VaR, sensitivity analysis, hedging strategies, and market limits
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate({ to: '/credit-risk' })}>
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Credit Risk</CardTitle>
              <CardDescription>
                PD/LGD/EAD modeling, underwriting, and counterparty risk management
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </ContentSection>

      <PersonalizedContent showFor={{ audience: ['investor', 'executive'] }}>
        <ContentSection
          title="Strategic Risk Oversight"
          description="For executives and investors, we provide strategic frameworks that align risk appetite with business objectives."
          bullets={[
            'Board-level risk reporting and dashboards',
            'Risk appetite framework design and implementation',
            'Strategic scenario planning and stress testing',
            'Regulatory compliance and governance oversight',
          ]}
          cta={{
            label: 'Learn About Governance',
            onClick: () => navigate({ to: '/governance' }),
          }}
        />
      </PersonalizedContent>

      <PersonalizedContent showFor={{ audience: ['analyst', 'risk-manager'] }}>
        <ContentSection
          title="Advanced Analytics & Modeling"
          description="Sophisticated quantitative methods and tools for risk measurement, monitoring, and management."
          bullets={[
            'Monte Carlo simulation and scenario analysis',
            'Value-at-Risk (VaR) and Expected Shortfall (ES) modeling',
            'Stress testing and reverse stress testing frameworks',
            'Model validation and backtesting methodologies',
          ]}
          cta={{
            label: 'Explore Analytics',
            onClick: () => navigate({ to: '/analytics' }),
          }}
          className="bg-muted/30"
        />
      </PersonalizedContent>

      <ContentSection
        title="Our Methodology"
        description="A proven approach combining quantitative rigor with practical implementation."
      >
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Assessment & Discovery</h3>
            <p className="text-muted-foreground">
              We begin by understanding your current risk landscape, organizational structure, and strategic objectives.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Framework Design</h3>
            <p className="text-muted-foreground">
              Custom risk frameworks aligned with industry best practices and regulatory requirements.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Implementation</h3>
            <p className="text-muted-foreground">
              Hands-on support for deploying risk systems, processes, and controls across your organization.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Continuous Improvement</h3>
            <p className="text-muted-foreground">
              Ongoing monitoring, model validation, and framework refinement to adapt to evolving risks.
            </p>
          </div>
        </div>
      </ContentSection>

      <RecommendedNextLinks />

      <ContentSection
        title="Ready to Transform Your Risk Management?"
        description="Connect with our team to discuss how we can help strengthen your risk framework."
        cta={{
          label: 'Contact Us',
          onClick: () => navigate({ to: '/contact' }),
        }}
        className="bg-muted/30 text-center"
      />
    </div>
  );
}
