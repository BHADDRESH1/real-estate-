import { Button } from '@/components/ui/button';
import { Shield, Users, Eye, ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-landscape.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Lush green farmland"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/80 to-forest-dark/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">India's First Privacy-Protected Real Estate Platform</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Buy Land <span className="text-gradient-gold">Safely</span>, Without Broker Interference
          </h1>

          {/* Description */}
          <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            We protect landowner's privacy by hiding exact locations. Only verified buyers get access to complete details through our human support team.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {[
              { icon: Shield, text: 'Location Protected' },
              { icon: Users, text: 'Verified Buyers Only' },
              { icon: Eye, text: 'Human Verification' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-primary-foreground/70">
                <Icon className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/properties">
              <Button variant="hero" size="xl" className="gap-2 w-full sm:w-auto">
                Explore Properties
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                How It Works
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary-foreground/10 backdrop-blur-md border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '500+', label: 'Properties Listed' },
              { value: '1,200+', label: 'Verified Buyers' },
              { value: '₹50Cr+', label: 'Deals Closed' },
              { value: '98%', label: 'Privacy Protected' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">{value}</p>
                <p className="text-primary-foreground/60 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
