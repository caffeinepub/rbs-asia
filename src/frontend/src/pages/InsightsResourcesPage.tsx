import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import { usePersonalization } from '../personalization/PersonalizationContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, BookOpen, CheckSquare, TrendingUp } from 'lucide-react';

export default function InsightsResourcesPage() {
  const navigate = useNavigate();
  const { riskFocusAreas, contentDepth } = usePersonalization();

  const featuredInsights = [
    riskFocusAreas.includes('investment') && {
      icon: TrendingUp,
      title: 'Portfolio Liquidity in Stressed Markets',
      description: 'Best practices for managing liquidity risk during market dislocations',
      category: 'Investment Risk',
    },
    riskFocusAreas.includes('market') && {
      icon: FileText,
      title: 'VaR Model Selection Guide',
      description: 'Choosing the right VaR methodology for your risk profile',
      category: 'Market Risk',
    },
    riskFocusAreas.includes('credit') && {
      icon: BookOpen,
      title: 'IFRS 9 ECL Implementation',
      description: 'Practical guidance for expected credit loss modeling',
      category: 'Credit Risk',
    },
  ].filter(Boolean);

  return (
    <div>
      <PageHero
        title="Insights & Resources"
        subtitle="Knowledge Hub"
        description="Curated content, frameworks, and best practices to enhance your risk management capabilities."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      {featuredInsights.length > 0 && (
        <ContentSection
          title="Featured Insights for You"
          description="Based on your interests, here are our most relevant resources."
          className="bg-muted/30"
        >
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {featuredInsights.map((insight: any, index) => {
              const Icon = insight.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">{insight.title}</CardTitle>
                    <CardDescription>{insight.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-xs font-medium text-muted-foreground">{insight.category}</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ContentSection>
      )}

      <ContentSection
        title="Risk Management Frameworks"
        description="Comprehensive frameworks and methodologies for building robust risk programs."
      >
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Risk Appetite Framework Template</CardTitle>
              <CardDescription>
                A structured approach to defining and articulating risk appetite across your organization
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <BookOpen className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Stress Testing Playbook</CardTitle>
              <CardDescription>
                Step-by-step guide for designing and implementing enterprise stress testing programs
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CheckSquare className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Model Validation Checklist</CardTitle>
              <CardDescription>
                Comprehensive checklist for independent model validation and documentation
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Risk Dashboard Design Guide</CardTitle>
              <CardDescription>
                Best practices for creating effective risk dashboards and management information
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </ContentSection>

      <ContentSection
        title="Risk Management Checklists"
        description="Practical checklists to ensure completeness and quality in your risk processes."
        className="bg-muted/30"
        bullets={[
          'New Product Approval: Risk assessment checklist for new products and services',
          'Model Development: Documentation and validation requirements',
          'Stress Testing: Scenario design and governance considerations',
          'Risk Committee Meetings: Agenda items and decision documentation',
          'Regulatory Examination: Preparation and response protocols',
        ]}
      />

      {contentDepth === 'advanced' && (
        <ContentSection
          title="Advanced Topics"
          description="Deep dives into sophisticated risk management techniques and emerging practices."
        >
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div>
              <h3 className="text-xl font-semibold mb-3">Machine Learning in Risk Management</h3>
              <p className="text-muted-foreground">
                Applications of ML for credit scoring, fraud detection, and early warning systems
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Climate Risk Integration</h3>
              <p className="text-muted-foreground">
                Incorporating physical and transition climate risks into risk frameworks
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Quantum Computing for Risk</h3>
              <p className="text-muted-foreground">
                Emerging applications of quantum computing in portfolio optimization and VaR
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Behavioral Risk Management</h3>
              <p className="text-muted-foreground">
                Understanding and mitigating cognitive biases in risk decision-making
              </p>
            </div>
          </div>
        </ContentSection>
      )}

      <ContentSection
        title="Recommended Reading"
        description="Essential books and publications for risk management professionals."
        bullets={[
          'The Essentials of Risk Management (Crouhy, Galai, Mark)',
          'Quantitative Risk Management (McNeil, Frey, Embrechts)',
          'Credit Risk Modeling (Bluhm, Overbeck, Wagner)',
          'Market Risk Analysis (Alexander)',
          'Risk Management and Financial Institutions (Hull)',
          'The Black Swan (Taleb) - Understanding tail risk and model limitations',
        ]}
        className={contentDepth === 'advanced' ? 'bg-muted/30' : ''}
      />

      <ContentSection
        title="Stay Informed"
        description="Connect with us to receive curated insights and updates on risk management best practices."
        cta={{
          label: 'Contact Us',
          onClick: () => navigate({ to: '/contact' }),
        }}
        className="text-center"
      />
    </div>
  );
}
