import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Users } from 'lucide-react';
import { Household } from '@/models/wedding';

interface HouseholdWelcomeHeaderProps {
  household: Household;
}

export function HouseholdWelcomeHeader({ household }: HouseholdWelcomeHeaderProps) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-serif text-gray-800 mb-2">Welcome!</h1>
      <p className="text-lg text-gray-600 mb-4">
        Hello <span className="font-semibold">{household.mainContactName}</span>
      </p>
      <Badge variant="secondary" className="bg-rose-100 text-rose-800">
        <Users className="h-4 w-4 mr-2" />
        Party of {household.maxGuests}
      </Badge>
    </div>
  );
}