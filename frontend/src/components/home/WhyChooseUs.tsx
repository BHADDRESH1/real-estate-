import { ShieldCheck, Users, Ban, Eye, Clock, BadgeCheck } from 'lucide-react';

const benefits = [
  {
    icon: Ban,
    title: 'No Broker Interference',
    description: 'Exact locations are hidden, so brokers cannot approach landowners directly.',
  },
  {
    icon: ShieldCheck,
    title: 'Owner Privacy Protected',
    description: 'Seller contact details are never exposed to the public.',
  },
  {
    icon: Users,
    title: 'Verified Buyers Only',
    description: 'Our team verifies every buyer before sharing property details.',
  },
  {
    icon: Eye,
    title: 'Human Oversight',
    description: 'Real people manage the entire process, not automated bots.',
  },
  {
    icon: Clock,
    title: 'Save Time',
    description: 'No more dealing with fake inquiries or time-wasters.',
  },
  {
    icon: BadgeCheck,
    title: 'Transparent Process',
    description: 'Clear pricing, no hidden fees, and complete documentation.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-forest-dark text-primary-foreground overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-medium text-sm uppercase tracking-wider">Why SecureLand</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-4">
            The Safest Way to Buy & Sell Land
          </h2>
          <p className="text-primary-foreground/70">
            We've built a system that prioritizes privacy, trust, and genuine transactions
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
