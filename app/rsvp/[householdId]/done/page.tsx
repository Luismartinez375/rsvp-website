'use client';

import React, { useState, useEffect } from 'react';
import { weddingAPI, Household, weddingData } from '@/models/wedding';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Calendar, MapPin, Clock, Users, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
export default function RSVPConfirmationPage({
  params,
}: {
  params: Promise<{ householdId: string }>
}) {
  const [household, setHousehold] = useState<Household | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then(({ householdId }) => {
      loadHousehold(householdId);
    }); // Ensure params is resolved
  
  }, []);

  const loadHousehold = async (householdId: string) => {
    try {
      setLoading(true);
      const householdData = await weddingAPI.getHouseholdById(householdId);
      
      if (!householdData) {
        setError('Invitation not found.');
        return;
      }

      if (householdData.rsvpStatus !== 'submitted') {
        setError('RSVP not found or not yet submitted.');
        return;
      }

      setHousehold(householdData);
    } catch (err) {
      setError('Failed to load confirmation details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-600 mb-4 mx-auto"></div>
          <p className="text-gray-600">Loading confirmation...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !household) {
    return (
      <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <h1 className="text-2xl font-serif text-gray-800 mb-4">Confirmation Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/rsvp">
            <Button className="w-full bg-rose-600 hover:bg-rose-700">
              Start Over
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const rsvp = household.rsvpResponse;
  if (!rsvp) return null;

  const attendingGuests = rsvp.respondingGuests.filter(guest => guest.attending);
  const confirmationCode = `WED-${household.id.slice(-6).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-green-100 rounded-full">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h1 className="text-4xl font-serif text-gray-800 mb-4">
            Thank You!
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Your RSVP has been successfully submitted
          </p>
          <Badge variant="secondary" className="bg-green-100 text-green-800 text-lg px-4 py-2">
            Confirmation: {confirmationCode}
          </Badge>
        </div>

        {/* RSVP Summary */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-serif text-gray-800 mb-6 flex items-center">
            <Users className="h-6 w-6 mr-2 text-rose-600" />
            Your RSVP Details
          </h2>
          
          <div className="space-y-6">
            {/* Household Info */}
            <div className="pb-4 border-b border-gray-200">
              <p className="text-gray-600 text-sm">Main Contact</p>
              <p className="text-lg font-medium text-gray-800">{household.mainContactName}</p>
              <p className="text-gray-600">{household.email}</p>
            </div>

            {/* Attendance Summary */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-3">Attendance Summary</h3>
              <p className="text-lg">
                <span className="font-semibold text-green-600">{rsvp.totalAttending}</span> out of{' '}
                <span className="font-semibold">{household.maxGuests}</span> guests will be attending
              </p>
            </div>

            {/* Attending Guests */}
            {attendingGuests.length > 0 && (
              <div className="pb-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Attending Guests</h3>
                <div className="space-y-3">
                  {attendingGuests.map((guest, index) => (
                    <div key={guest.guestId} className="bg-green-50 p-3 rounded-lg">
                      <p className="font-medium text-gray-800">{guest.name}</p>
                      {guest.dietaryRestrictions && (
                        <p className="text-sm text-gray-600 mt-1">
                          <span className="font-medium">Dietary notes:</span> {guest.dietaryRestrictions}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No one attending message */}
            {attendingGuests.length === 0 && (
              <div className="pb-4 border-b border-gray-200">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-gray-700">We're sorry you can't make it to our special day.</p>
                  <p className="text-gray-600 text-sm mt-1">We'll miss you, but understand!</p>
                </div>
              </div>
            )}

            {/* Message */}
            {rsvp.message && (
              <div className="pb-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">Your Message</h3>
                <div className="bg-rose-50 p-4 rounded-lg">
                  <p className="text-gray-700 italic">"{rsvp.message}"</p>
                </div>
              </div>
            )}

            {/* Submission Date */}
            <div>
              <p className="text-sm text-gray-500">
                Submitted on {rsvp.createdAt?.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        </Card>

        {/* Wedding Details Reminder */}
        <Card className="p-8 mb-8 bg-rose-50 border-rose-200">
          <h2 className="text-2xl font-serif text-gray-800 mb-6 flex items-center">
            <Calendar className="h-6 w-6 mr-2 text-rose-600" />
            Wedding Details
          </h2>
          
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-rose-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">Date</p>
                  <p className="text-gray-700">
                    {weddingData.date.ceremony.toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-rose-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">Time</p>
                  <p className="text-gray-700">
                    {weddingData.date.ceremony.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })} Ceremony
                  </p>
                  <p className="text-gray-700">
                    {weddingData.date.reception.toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })} Reception
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-rose-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-800">Location</p>
                <p className="text-gray-700">{weddingData.venue.name}</p>
                <p className="text-gray-600 text-sm">
                  {weddingData.venue.address.street}<br />
                  {weddingData.venue.address.city}, {weddingData.venue.address.state} {weddingData.venue.address.zipCode}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6 mb-8 bg-gray-50">
          <h3 className="font-semibold text-gray-800 mb-4">Need to Make Changes?</h3>
          <p className="text-gray-600 mb-4">
            If you need to update your RSVP, please contact us directly:
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-rose-600" />
              <span className="text-gray-700">sarah.michael.wedding@email.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-rose-600" />
              <span className="text-gray-700">(555) 123-4567</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="text-center space-y-4">
          <Link href="/">
            <Button size="lg" className="w-full bg-rose-600 hover:bg-rose-700">
              Back to Wedding Details
            </Button>
          </Link>
          
          <p className="text-sm text-gray-500">
            We can't wait to celebrate with you! ❤️
          </p>
        </div>
      </div>
    </div>
  );
}
