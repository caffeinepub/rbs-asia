import { Link } from '@tanstack/react-router';
import { usePersonalization } from '../../personalization/PersonalizationContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface Recommendation {
  path: string;
  title: string;
  description: string;
}

export default function RecommendedNextLinks() {
  const { riskFocusAreas, contentDepth, audience } = usePersonalization();

  const recommendations: Recommendation[] = [];

  if (riskFocusAreas.includes('investment')) {
    recommendations.push({
      path: '/investment-risk',
      title: 'Investment Risk',
      description: 'Explore portfolio construction, liquidity, and concentration risk',
    });
  }

  if (riskFocusAreas.includes('market')) {
    recommendations.push({
      path: '/market-risk',
      title: 'Market Risk',
      description: 'Learn about VaR, sensitivities, and hedging strategies',
    });
  }

  if (riskFocusAreas.includes('credit')) {
    recommendations.push({
      path: '/credit-risk',
      title: 'Credit Risk',
      description: 'Understand PD/LGD/EAD and counterparty risk management',
    });
  }

  if (contentDepth === 'advanced' || audience === 'analyst') {
    recommendations.push({
      path: '/analytics',
      title: 'Risk Analytics & Stress Testing',
      description: 'Advanced scenario analysis and model risk management',
    });
  }

  if (audience === 'executive' || audience === 'risk-manager') {
    recommendations.push({
      path: '/governance',
      title: 'Risk Governance & Framework',
      description: 'Governance models, policies, and risk appetite frameworks',
    });
  }

  recommendations.push({
    path: '/insights',
    title: 'Insights & Resources',
    description: 'Curated content, frameworks, and best practices',
  });

  const uniqueRecommendations = recommendations.slice(0, 3);

  if (uniqueRecommendations.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <h2 className="text-2xl font-semibold mb-8 text-center">Recommended for You</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {uniqueRecommendations.map((rec) => (
            <Link key={rec.path} to={rec.path}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {rec.title}
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </CardTitle>
                  <CardDescription>{rec.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
