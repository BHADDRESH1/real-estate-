import { Shield, UserCheck, Phone, MapPin, FileCheck, Handshake } from 'lucide-react';

const steps = [
  {
    icon: Shield,
    title: 'Protected Listings',
    description: 'Properties are listed with only general area info. No exact addresses or seller contacts exposed.',
    color: 'bg-primary',
  },
  {
    icon: UserCheck,
    title: 'Express Interest',
    description: 'Genuine buyers click "I\'m Interested" and provide their details for verification.',
    color: 'bg-gold',
  },
  {
    icon: Phone,
    title: 'Human Verification',
    description: 'Our team contacts you to verify your identity, budget, and genuine interest.',
    color: 'bg-forest-light',
  },
  {
    icon: MapPin,
    title: 'Get Full Details',
    description: 'Once verified, you receive exact location, photos, and all property information.',
    color: 'bg-primary',
  },
  {
    icon: FileCheck,
    title: 'Site Visit',
    description: 'Our team arranges a guided site visit with proper documentation.',
    color: 'bg-gold',
  },
  {
    icon: Handshake,
    title: 'Secure Deal',
    description: 'We facilitate safe negotiations and help close the deal with full transparency.',
    color: 'bg-forest-light',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Process</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            How SecureLand Works
          </h2>
          <p className="text-muted-foreground">
            A human-assisted process that protects both buyers and sellers while ensuring genuine transactions
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative bg-card rounded-xl p-6 shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 group"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-background rounded-full border-2 border-primary flex items-center justify-center text-primary font-bold text-sm">
                {index + 1}
              </div>

              {/* Icon */}
              <div className={`w-14 h-14 ${step.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
