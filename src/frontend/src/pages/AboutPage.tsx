import { useNavigate } from '@tanstack/react-router';
import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Award, Users, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div>
      <PageHero
        title="About RBS.ASIA"
        subtitle="Who We Are"
        description="A team of risk management professionals dedicated to helping financial institutions navigate complexity with confidence."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <ContentSection
        title="Our Mission"
        description="To empower financial institutions with world-class risk management frameworks, advanced analytics, and strategic insights that drive sustainable growth and resilience."
      >
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <Target className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Purpose-Driven</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We believe effective risk management is the foundation of sustainable financial performance and stakeholder trust.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Award className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Excellence</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our commitment to technical rigor and practical implementation sets us apart in the industry.
              </p>
            </CardContent>
          </Card>
        </div>
      </ContentSection>

      <ContentSection
        title="Our Principles"
        className="bg-muted/30"
        bullets={[
          'Quantitative rigor combined with practical business judgment',
          'Transparency and clear communication at all levels',
          'Continuous learning and adaptation to evolving risks',
          'Collaboration with clients as true partners',
          'Independence and objectivity in risk assessment',
          'Regulatory compliance as a baseline, not a ceiling',
        ]}
      />

      <ContentSection
        title="Our Expertise"
        description="Decades of combined experience across investment management, banking, insurance, and regulatory environments."
      >
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Experienced Team</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Former CROs, quantitative analysts, and risk managers from leading global institutions.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Lightbulb className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Innovative Approach</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Leveraging cutting-edge analytics, machine learning, and scenario modeling techniques.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Award className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Proven Track Record</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Successfully implemented risk frameworks for institutions managing over $50B in assets.
              </p>
            </CardContent>
          </Card>
        </div>
      </ContentSection>

      <ContentSection
        title="Governance Mindset"
        description="We embed governance thinking into every engagement, ensuring risk frameworks are sustainable, auditable, and aligned with board expectations."
        className="bg-muted/30"
        cta={{
          label: 'Explore Our Services',
          onClick: () => navigate({ to: '/services' }),
        }}
      />

      <ContentSection
        title="Let's Work Together"
        description="Ready to elevate your risk management capabilities? We'd love to hear from you."
        cta={{
          label: 'Get in Touch',
          onClick: () => navigate({ to: '/contact' }),
        }}
        className="text-center"
      />
    </div>
  );
}
