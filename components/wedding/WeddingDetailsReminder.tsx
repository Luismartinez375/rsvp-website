import React from 'react';
import { Card } from '@/components/ui/card';
import { Calendar, MapPin, Clock } from 'lucide-react';

export function WeddingDetailsReminder() {
  return (
    <Card className="p-6 bg-rose-50 border-rose-200">
      <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
        <Calendar className="h-5 w-5 mr-2 text-rose-600" />
        Wedding Details
      </h3>
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div className="flex items-center text-gray-700">
          <Calendar className="h-4 w-4 mr-2 text-rose-500" />
          June 15th, 2027
        </div>
        <div className="flex items-center text-gray-700">
          <Clock className="h-4 w-4 mr-2 text-rose-500" />
          4:00 PM Ceremony
        </div>
        <div className="flex items-center text-gray-700 md:col-span-2">
          <MapPin className="h-4 w-4 mr-2 text-rose-500" />
          Sunset Gardens, 1234 Wedding Lane, City, ST 12345
        </div>
      </div>
    </Card>
  );
}