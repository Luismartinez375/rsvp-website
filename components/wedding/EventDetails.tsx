import { Card } from '@/components/ui/card';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { WeddingDetails } from '@/models/wedding';

interface EventDetailsProps {
  weddingDetails: WeddingDetails;
  formatDate: (date: Date) => string;
  formatTime: (date: Date) => string;
}

export function EventDetails({ weddingDetails, formatDate, formatTime }: EventDetailsProps) {
  const { date, venue } = weddingDetails;
  
  return (
    <section className="py-12">
      <div className="max-w-3xl mx-auto">
        <Card className="p-8 shadow-lg border-0 bg-white/80 backdrop-blur">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {/* Date */}
            <div className="flex flex-col items-center space-y-4">
              <div className="p-3 bg-rose-50 rounded-full">
                <Calendar className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-lg mb-2">When</h3>
                <p className="text-2xl font-serif text-gray-700 mb-1">
                  {formatDate(date.ceremony)}
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="flex flex-col items-center space-y-4">
              <div className="p-3 bg-rose-50 rounded-full">
                <Clock className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-lg mb-2">Time</h3>
                <p className="text-xl text-gray-700 mb-1">
                  {formatTime(date.ceremony)}
                </p>
                <p className="text-sm text-gray-600">Ceremony</p>
                <p className="text-sm text-gray-600 mt-1">
                  {formatTime(date.reception)} Reception
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col items-center space-y-4">
              <div className="p-3 bg-rose-50 rounded-full">
                <MapPin className="h-6 w-6 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-lg mb-2">Where</h3>
                <p className="text-lg text-gray-700 mb-1">{venue.name}</p>
                <p className="text-sm text-gray-600">{venue.address.street}</p>
                <p className="text-sm text-gray-600">
                  {venue.address.city}, {venue.address.state} {venue.address.zipCode}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}