import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Building, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const ListProperty = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        propertyType: '',
        location: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Request Submitted!",
            description: "Our team will contact you shortly to verify your property details.",
        });
        setFormData({ name: '', email: '', phone: '', propertyType: '', location: '', description: '' });
    };

    return (
        <Layout>
            {/* Header */}
            <section className="bg-gradient-hero text-primary-foreground py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl">
                        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                            List Your Property
                        </h1>
                        <p className="text-primary-foreground/80">
                            Partner with SecureLand to sell or rent your property to verified buyers.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                                    Why List With Us?
                                </h2>
                                <p className="text-muted-foreground">
                                    SecureLand ensures a hassle-free experience with verified buyers and tenants.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Building className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Premium Exposure</h3>
                                        <p className="text-muted-foreground">Get your property seen by high-net-worth individuals and corporate clients.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Location Analysis</h3>
                                        <p className="text-muted-foreground">We provide detailed location insights to attract the right interest.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-card rounded-xl p-6 md:p-8 border border-border shadow-card">
                                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                                    Property Details
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                            <Label htmlFor="propertyType">Property Type</Label>
                                            <Input
                                                id="propertyType"
                                                value={formData.propertyType}
                                                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                                                placeholder="e.g. Apartment, Villa, Land"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="location">Property Location</Label>
                                        <Input
                                            id="location"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            placeholder="e.g. Banjara Hills, Hyderabad"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="description">Property Description</Label>
                                        <Textarea
                                            id="description"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Tell us more about your property (size, amenities, etc.)"
                                            rows={5}
                                            required
                                        />
                                    </div>

                                    <Button type="submit" variant="gold" size="lg" className="gap-2">
                                        <Send className="w-4 h-4" />
                                        Submit Listing
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default ListProperty;
