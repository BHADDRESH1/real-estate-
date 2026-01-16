import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { mockProperties, formatPrice } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  MapPin, Maximize, Lock, Crown, ArrowLeft, Phone,
  Shield, CheckCircle, AlertCircle, Calendar, User
} from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import propertyBlur1 from '@/assets/property-blur-1.jpg';
import propertyBlur2 from '@/assets/property-blur-2.jpg';
import propertyBlur3 from '@/assets/property-blur-3.jpg';

const blurImages = [propertyBlur1, propertyBlur2, propertyBlur3];

const PropertyDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    message: '',
  });

  const property = mockProperties.find(p => p.id === id);

  if (!property) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
          <Link to="/properties">
            <Button variant="outline">Back to Properties</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const imageIndex = parseInt(id || '0') % blurImages.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the lead data to your backend
    toast({
      title: "Interest Submitted!",
      description: "Our team will contact you within 24 hours to verify your details.",
    });
    setIsDialogOpen(false);
    setFormData({ name: '', email: '', phone: '', budget: '', message: '' });
  };

  const landTypeBadgeColors: Record<string, string> = {
    Agricultural: 'bg-green-100 text-green-800 border-green-200',
    Residential: 'bg-blue-100 text-blue-800 border-blue-200',
    Commercial: 'bg-amber-100 text-amber-800 border-amber-200',
    Industrial: 'bg-slate-100 text-slate-800 border-slate-200',
    Mixed: 'bg-purple-100 text-purple-800 border-purple-200',
  };

  return (
    <Layout>
      {/* Back Navigation */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link to="/properties" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="relative rounded-xl overflow-hidden h-80 md:h-96">
              <img
                src={blurImages[imageIndex]}
                alt="Protected property"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />

              {/* Privacy Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-charcoal/80 backdrop-blur-sm text-primary-foreground px-3 py-1.5 rounded-full text-sm font-medium">
                <Lock className="w-4 h-4" />
                Location Protected
              </div>

              {property.isPremium && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-gradient-to-r from-gold to-gold-light text-charcoal px-3 py-1.5 rounded-full text-sm font-semibold">
                  <Crown className="w-4 h-4" />
                  Premium Listing
                </div>
              )}

              <Badge className={`absolute bottom-4 left-4 ${landTypeBadgeColors[property.landType]}`}>
                {property.landType}
              </Badge>
            </div>

            {/* Title & Basic Info */}
            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                {property.title}
              </h1>

              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{property.areaName}</span>
                  <Badge variant="secondary">~{property.radiusKm} km radius</Badge>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Maximize className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">{property.landSize} {property.landUnit}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Listed {property.createdAt.toLocaleDateString()}</span>
                </div>
              </div>

              {/* Description */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h2 className="font-serif text-lg font-semibold text-foreground mb-3">About This Property</h2>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>
            </div>

            {/* Features */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h2 className="font-serif text-lg font-semibold text-foreground mb-4">Key Features</h2>
              <div className="grid grid-cols-2 gap-3">
                {property.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    Why is the location hidden?
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We protect landowner privacy by hiding exact locations. This prevents brokers from directly approaching property owners.
                    Only verified, genuine buyers receive complete details including exact address, photos, and seller contact after our human team verifies their identity and genuine interest.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <div className="bg-card rounded-xl p-6 border border-border shadow-card sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Price Range</p>
                <p className="font-serif text-3xl font-bold text-primary">
                  {formatPrice(property.priceMin)} - {formatPrice(property.priceMax)}
                </p>
              </div>

              {/* Interest Button */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="gold" size="xl" className="w-full mb-4">
                    I'm Interested
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-xl">Express Your Interest</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="budget">Your Budget</Label>
                      <Input
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="e.g., ₹15-20 Lakhs"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message (Optional)</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your requirements..."
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full" variant="gold">
                      Submit Interest
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Our team will contact you within 24 hours
                    </p>
                  </form>
                </DialogContent>
              </Dialog>

              <Button variant="outline" className="w-full gap-2" asChild>
                <a href="tel:+919876543210">
                  <Phone className="w-4 h-4" />
                  Talk to Expert
                </a>
              </Button>

              {/* Verification Notice */}
              <div className="mt-6 p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground">
                    <p className="font-medium text-foreground mb-1">Verification Required</p>
                    <p>Our team will verify your identity and genuine interest before sharing full property details.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PropertyDetail;
