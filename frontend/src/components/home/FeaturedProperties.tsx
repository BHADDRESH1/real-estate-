import PropertyCard from '@/components/property/PropertyCard';
import { mockProperties } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedProperties = () => {
  const featuredProperties = mockProperties.filter(p => p.isPremium).slice(0, 3);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Featured</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
              Premium Properties
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Hand-picked premium listings with verified documentation and priority support
            </p>
          </div>
          <Link to="/properties">
            <Button variant="outline" className="gap-2">
              View All Properties
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
