import { Button } from '@/components/ui/button';
import { WeddingDetails } from '@/models/wedding';

interface RSVPSectionProps {
  weddingDetails: WeddingDetails;
  isDeadlinePassed: boolean;
  formatDate: (date: Date) => string;
  onRSVPClick: () => void;
}

export function RSVPSection({ weddingDetails, isDeadlinePassed, formatDate, onRSVPClick }: RSVPSectionProps) {
  return (
    <section className="py-16 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-serif text-gray-800 mb-6">
          Will you join us?
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          We're excited to celebrate this special day with our loved ones. 
          Please let us know if you'll be able to attend by responding by {formatDate(weddingDetails.date.rsvpDeadline)}.
        </p>
        
        {/* RSVP Button */}
        <Button 
          size="lg" 
          onClick={onRSVPClick}
          disabled={isDeadlinePassed}
          className="text-xl px-12 py-6 bg-rose-600 hover:bg-rose-700 text-white shadow-lg transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isDeadlinePassed ? 'RSVP Closed' : 'RSVP Now'}
        </Button>
        
        <p className="text-sm text-gray-500 mt-4">
          {isDeadlinePassed 
            ? 'The RSVP deadline has passed' 
            : `Response requested by ${formatDate(weddingDetails.date.rsvpDeadline)}`
          }
        </p>
      </div>
    </section>
  );
}