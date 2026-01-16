import Layout from '@/components/layout/Layout';
import { Shield, UserCheck, Phone, MapPin, FileCheck, Handshake, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const steps = [
  {
    icon: Shield,
    title: 'Protected Listings',
    description: 'Admin uploads property details with only general area information. Exact addresses, seller contacts, and identifiable photos are kept private.',
    details: [
      'Only area name shown (e.g., "Near Guntur - 8km radius")',
      'Blurred or cropped property photos',
      'No seller contact information displayed',
      'Price range instead of exact price',
    ],
  },
  {
    icon: UserCheck,
    title: 'Express Interest',
    description: 'When you find a property you like, click "I\'m Interested" and provide your details. This creates a lead that goes to our verification team.',
    details: [
      'Register with your contact details',
      'Specify your budget and requirements',
      'Submit a brief message about your interest',
      'Your inquiry is logged securely',
    ],
  },
  {
    icon: Phone,
    title: 'Human Verification',
    description: 'Our internal team receives your lead and initiates the verification process. We ensure you\'re a genuine buyer, not a broker.',
    details: [
      'Team calls you within 24 hours',
      'Verification of identity and intent',
      'Discussion of your budget and timeline',
      'Assessment of genuine interest',
    ],
  },
  {
    icon: MapPin,
    title: 'Full Details Revealed',
    description: 'Once verified as a genuine buyer, you receive complete property information including exact location, clear photos, and seller details.',
    details: [
      'Exact property address',
      'High-quality property photos',
      'Complete documentation details',
      'Direct communication channel',
    ],
  },
  {
    icon: FileCheck,
    title: 'Site Visit & Verification',
    description: 'Our team arranges a guided site visit. We also offer document verification services to ensure everything is legitimate.',
    details: [
      'Scheduled site visit with our agent',
      'Property boundary verification',
      'Document authenticity check',
      'Legal clearance confirmation',
    ],
  },
  {
    icon: Handshake,
    title: 'Secure Deal Closure',
    description: 'We facilitate negotiations between you and the seller, ensuring transparent pricing and safe transaction completion.',
    details: [
      'Fair price negotiation',
      'Documentation assistance',
      'Registration support',
      'Post-sale handover',
    ],
  },
];

const HowItWorks = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-gold font-medium text-sm uppercase tracking-wider">Our Process</span>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6">
              How SecureLand Protects Your Real Estate Transaction
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              A human-assisted, privacy-first approach that ensures safe property transactions for both buyers and sellers.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative bg-card rounded-xl p-6 md:p-8 shadow-card border border-border/50"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                  {index + 1}
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-3 top-full w-0.5 h-12 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Start Your Safe Property Search?
            </h2>
            <p className="text-muted-foreground mb-8">
              Browse our protected listings and find your dream property with complete peace of mind.
            </p>
            <Link to="/properties">
              <Button variant="gold" size="xl" className="gap-2">
                Explore Properties
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorks;
