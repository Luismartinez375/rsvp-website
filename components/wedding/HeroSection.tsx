// View Components - Presentation layer
import { Badge } from '@/components/ui/badge';
import { Heart } from 'lucide-react';
import { WeddingDetails } from '@/models/wedding';

interface HeroSectionProps {
  weddingDetails: WeddingDetails;
  daysUntilWedding: number;
}

export function HeroSection({ weddingDetails, daysUntilWedding }: HeroSectionProps) {
  return (
    <section className="text-center py-16 lg:py-24">
      <div className="max-w-4xl mx-auto">
        {/* Heart Icon */}
        <div className="mb-6 flex justify-center">
          <div className="p-4 bg-rose-100 rounded-full">
            <Heart className="h-8 w-8 text-rose-500 fill-current" />
          </div>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl lg:text-7xl font-serif text-gray-800 mb-6 leading-tight">
          {weddingDetails.couple.bride} & {weddingDetails.couple.groom}
        </h1>
        
        {/* Subheading */}
        <p className="text-xl lg:text-2xl text-gray-600 mb-8 font-light">
          {weddingDetails.details.description}
        </p>
        
        {/* Save the Date Badge */}
        <Badge variant="secondary" className="mb-4 text-lg px-6 py-2 bg-rose-100 text-rose-800 hover:bg-rose-200">
          Save the Date
        </Badge>
        
        {/* Days countdown */}
        {daysUntilWedding > 0 && (
          <p className="text-sm text-gray-500 mt-2">
            {daysUntilWedding} days to go! 💕
          </p>
        )}
      </div>
    </section>
  );
}