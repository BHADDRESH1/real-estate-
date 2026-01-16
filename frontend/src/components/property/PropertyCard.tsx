import { Property } from '@/types/property';
import { formatPrice } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Maximize, Lock, Crown, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import propertyBlur1 from '@/assets/property-blur-1.jpg';
import propertyBlur2 from '@/assets/property-blur-2.jpg';
import propertyBlur3 from '@/assets/property-blur-3.jpg';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const blurImages = [propertyBlur1, propertyBlur2, propertyBlur3];

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  const imageIndex = index % blurImages.length;

  const landTypeBadgeColors: Record<string, string> = {
    Agricultural: 'bg-green-100 text-green-800 border-green-200',
    Residential: 'bg-blue-100 text-blue-800 border-blue-200',
    Commercial: 'bg-amber-100 text-amber-800 border-amber-200',
    Industrial: 'bg-slate-100 text-slate-800 border-slate-200',
    Mixed: 'bg-purple-100 text-purple-800 border-purple-200',
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50">
      {/* Image Container */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={blurImages[imageIndex]}
          alt="Protected property"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Privacy Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        
        {/* Privacy Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-charcoal/80 backdrop-blur-sm text-primary-foreground px-2.5 py-1 rounded-full text-xs font-medium">
          <Lock className="w-3 h-3" />
          Location Protected
        </div>

        {/* Premium Badge */}
        {property.isPremium && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-gold to-gold-light text-charcoal px-2.5 py-1 rounded-full text-xs font-semibold">
            <Crown className="w-3 h-3" />
            Premium
          </div>
        )}

        {/* Land Type */}
        <Badge className={`absolute bottom-3 left-3 ${landTypeBadgeColors[property.landType]}`}>
          {property.landType}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-2 line-clamp-1">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{property.areaName}</span>
          <span className="text-xs bg-secondary px-1.5 py-0.5 rounded">~{property.radiusKm} km radius</span>
        </div>

        {/* Size */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
          <Maximize className="w-4 h-4 text-primary" />
          <span className="font-medium text-foreground">{property.landSize} {property.landUnit}</span>
        </div>

        {/* Price Range */}
        <div className="bg-secondary/50 rounded-lg p-3 mb-4">
          <p className="text-xs text-muted-foreground mb-1">Price Range</p>
          <p className="font-serif text-xl font-bold text-primary">
            {formatPrice(property.priceMin)} - {formatPrice(property.priceMax)}
          </p>
        </div>

        {/* Features Preview */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.features.slice(0, 3).map((feature) => (
            <span key={feature} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
              {feature}
            </span>
          ))}
          {property.features.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-1">
              +{property.features.length - 3} more
            </span>
          )}
        </div>

        {/* CTA */}
        <Link to={`/properties/${property.id}`}>
          <Button className="w-full" variant="default">
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
