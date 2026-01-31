import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Users, Check, X, Utensils } from 'lucide-react';
import { Household, RSVPResponse } from '@/models/wedding';

interface GuestListFormProps {
  household: Household;
  rsvpData: RSVPResponse;
  onGuestAttendanceChange: (guestId: string, attending: boolean) => void;
  onGuestDietaryChange: (guestId: string, dietaryRestrictions: string) => void;
}

// Validation function to check if form is complete
export function isGuestListFormValid(household: Household, rsvpData: RSVPResponse): boolean {
  // Check if all guests have made an attendance decision
  return household.guests.every(guest => {
    const guestRSVP = rsvpData.respondingGuests.find(g => g.guestId === guest.id);
    return guestRSVP && guestRSVP.attending !== undefined;
  });
}

export function GuestListForm({ 
  household, 
  rsvpData, 
  onGuestAttendanceChange, 
  onGuestDietaryChange 
}: GuestListFormProps) {
  return (
    <div className="space-y-6">
      {/* Header with Icon */}
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="p-3 bg-rose-100 rounded-full">
            <Users className="h-6 w-6 text-rose-600" />
          </div>
        </div>
        <h2 className="text-2xl md:text-3xl font-serif text-gray-800">
          Who's Coming?
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          Please let us know who will be joining us for our special day
        </p>
      </div>
      
      {/* Guest List */}
      <div className="space-y-4">
        {household.guests.map((guest) => {
          const guestRSVP = rsvpData.respondingGuests.find(g => g.guestId === guest.id);
          if (!guestRSVP) return null;

          return (
            <Card key={guest.id} className="p-2 md:p-6 bg-white border-2 hover:border-rose-200 transition-colors">
              <div className="space-y-4">
                {/* Guest Name */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-lg md:text-xl font-medium text-gray-800">
                      {guest.firstName} {guest.lastName}
                    </h3>
                    {guest.isMainContact && (
                      <span className="text-xs md:text-sm text-rose-600 bg-rose-100 px-2 py-1 rounded-full">
                        Main Contact
                      </span>
                    )}
                  </div>
                </div>

                {/* Attendance Selection - Much clearer buttons */}
                <div className="space-y-3">
                  <Label className="text-base font-medium text-gray-700">
                    Will {guest.firstName} be attending? *
                  </Label>
                  <div className="grid grid-cols-2 gap-3 max-md:flex max-md:flex-col">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onGuestAttendanceChange(guest.id, true)}
                      className={`h-12 text-base font-medium transition-all ${
                        guestRSVP.attending === true 
                          ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' 
                          : 'border-gray-300 hover:border-green-500 hover:text-green-600 bg-white'
                      }`}
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Yes, I'll be there!
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onGuestAttendanceChange(guest.id, false)}
                      className={`h-12 text-base font-medium transition-all ${
                        guestRSVP.attending === false 
                          ? 'bg-gray-600 hover:bg-gray-700 text-white border-gray-600' 
                          : 'border-gray-300 hover:border-gray-500 hover:text-gray-600 bg-white'
                      }`}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Sorry, can't make it
                    </Button>
                  </div>
                </div>

                {/* Dietary Restrictions (shown only if attending) */}
                {guestRSVP.attending === true && (
                  <div className="space-y-3 md:p-4  bg-green-50 rounded-lg border border-green-200">
                    <Label htmlFor={`dietary-${guest.id}`} className="flex items-center gap-2 text-base font-medium text-gray-700">
                      <Utensils className="h-4 w-4 text-green-600" />
                      Any dietary restrictions or allergies?
                    </Label>
                    <Input
                      id={`dietary-${guest.id}`}
                      type="text"
                      value={guestRSVP.dietaryRestrictions || ''}
                      onChange={(e) => {
                        onGuestDietaryChange(guest.id, e.target.value);
                      }}
                      placeholder="e.g., Vegetarian, Gluten-free, Nut allergy..."
                      className="bg-white text-base h-12 border-green-300 focus:border-green-500"
                    />
                    <p className="text-sm text-green-700">
                      Leave blank if no special dietary needs
                    </p>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Attendance Summary */}
      <div className="p-4 md:p-6 bg-rose-50 rounded-lg border border-rose-200">
        <div className="text-center space-y-2">
          <div className="text-2xl md:text-3xl font-bold text-rose-800">
            {rsvpData.totalAttending} out of {household.maxGuests}
          </div>
          <p className="text-sm md:text-base text-gray-700">
            {rsvpData.totalAttending === 1 ? 'guest' : 'guests'} will be attending
          </p>
        </div>
      </div>

      {/* Form Validation Message */}
      {!isGuestListFormValid(household, rsvpData) && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-center text-amber-800 text-sm md:text-base">
            ⚠️ Please make sure to indicate whether each guest will be attending before continuing
          </p>
        </div>
      )}
    </div>
  );
}
