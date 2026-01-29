import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Household, RSVPResponse } from '@/models/wedding';

interface GuestListFormProps {
  household: Household;
  rsvpData: RSVPResponse;
  onGuestAttendanceChange: (guestId: string, attending: boolean) => void;
  onGuestDietaryChange: (guestId: string, dietaryRestrictions: string) => void;
}

export function GuestListForm({ 
  household, 
  rsvpData, 
  onGuestAttendanceChange, 
  onGuestDietaryChange 
}: GuestListFormProps) {
  return (
    <div>
      <h2 className="text-2xl font-serif text-gray-800 mb-6">
        Please let us know who will be attending
      </h2>
      
      {/* Guest List */}
      <div className="space-y-6">
        {household.guests.map((guest) => {
          const guestRSVP = rsvpData.respondingGuests.find(g => g.guestId === guest.id);
          if (!guestRSVP) return null;

          return (
            <Card key={guest.id} className="p-6 bg-gray-50">
              <div className="space-y-4">
                {/* Guest Name and Attendance */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">
                      {guest.firstName} {guest.lastName}
                    </h3>
                    {guest.isMainContact && (
                      <span className="text-sm text-rose-600">Main Contact</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`attending-${guest.id}`}
                      checked={guestRSVP.attending}
                      onCheckedChange={(checked) => 
                        onGuestAttendanceChange(guest.id, !!checked)
                      }
                      className="data-[state=checked]:bg-rose-600 data-[state=checked]:border-rose-600"
                    />
                    <Label 
                      htmlFor={`attending-${guest.id}`}
                      className="text-lg font-medium cursor-pointer"
                    >
                      Will Attend
                    </Label>
                  </div>
                </div>

                {/* Dietary Restrictions (shown only if attending) */}
                {guestRSVP.attending && (
                  <div className="space-y-2">
                    <Label htmlFor={`dietary-${guest.id}`} className="text-sm font-medium text-gray-700">
                      Dietary restrictions or food allergies
                    </Label>
                    <Input
                      id={`dietary-${guest.id}`}
                      type="text"
                      value={guestRSVP.dietaryRestrictions || ''}
                      onChange={(e) => {
                        onGuestDietaryChange(guest.id, e.target.value);
                      }}
                      placeholder="Any special dietary needs?"
                      className="bg-white"
                    />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Attendance Summary */}
      <div className="mt-6 p-4 bg-rose-50 rounded-lg">
        <p className="text-center text-gray-700">
          <strong>{rsvpData.totalAttending}</strong> out of{' '}
          <strong>{household.maxGuests}</strong> guests will be attending
        </p>
      </div>
    </div>
  );
}
