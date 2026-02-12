import PageHero from '../components/content/PageHero';
import ContentSection from '../components/content/ContentSection';
import ContactForm from '../components/contact/ContactForm';
import { getContactSubmissions } from '../components/contact/useContactSubmissions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Shield, Mail } from 'lucide-react';

export default function ContactPage() {
  const submissions = getContactSubmissions();

  return (
    <div>
      <PageHero
        title="Get in Touch"
        subtitle="Contact Us"
        description="Ready to strengthen your risk management capabilities? Our team is here to help."
        backgroundImage="/assets/generated/hero-bg.dim_2400x1350.png"
      />

      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <Clock className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Response Time</CardTitle>
                <CardDescription>
                  We respond to all inquiries within 24 hours during business days
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Confidentiality</CardTitle>
                <CardDescription>
                  All communications are treated with strict confidentiality
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Mail className="h-8 w-8 text-primary mb-2" />
                <CardTitle>No Obligation</CardTitle>
                <CardDescription>
                  Initial consultations are complimentary with no commitment required
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <ContactForm />
        </div>
      </section>

      {submissions.length > 0 && (
        <ContentSection
          title="Demo: Stored Submissions"
          description="For demonstration purposes, your form submissions are stored locally in your browser."
          className="bg-muted/30"
        >
          <div className="space-y-4 mt-6">
            {submissions.slice(-3).reverse().map((submission, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-base">{submission.name}</CardTitle>
                  <CardDescription>
                    {submission.email} • {new Date(submission.timestamp).toLocaleString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{submission.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ContentSection>
      )}
    </div>
  );
}
