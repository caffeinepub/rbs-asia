import { type ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ContentSectionProps {
  title: string;
  description?: string;
  badge?: string;
  children?: ReactNode;
  metrics?: Array<{ label: string; value: string }>;
  bullets?: string[];
  cta?: {
    label: string;
    onClick: () => void;
  };
  variant?: 'default' | 'card';
  className?: string;
}

export default function ContentSection({
  title,
  description,
  badge,
  children,
  metrics,
  bullets,
  cta,
  variant = 'default',
  className = '',
}: ContentSectionProps) {
  const content = (
    <>
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 className="mb-4">{title}</h2>
      {description && <p className="text-lg text-muted-foreground mb-6">{description}</p>}
      {bullets && (
        <ul className="space-y-3 mb-6">
          {bullets.map((bullet, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
              <span className="text-muted-foreground">{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {metrics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-primary mb-1">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      )}
      {children}
      {cta && (
        <Button onClick={cta.onClick} className="mt-6">
          {cta.label}
        </Button>
      )}
    </>
  );

  if (variant === 'card') {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    );
  }

  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="container">
        <div className="max-w-4xl mx-auto">{content}</div>
      </div>
    </section>
  );
}
