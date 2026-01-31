'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useHouseholdRSVPController } from '@/controllers/weddingController';
import { Card } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { HouseholdWelcomeHeader } from '@/components/wedding/HouseholdWelcomeHeader';
import { WeddingDetailsReminder } from '@/components/wedding/WeddingDetailsReminder';
import { GuestListForm } from '@/components/wedding/GuestListForm';
import { MessageInput } from '@/components/wedding/MessageInput';
import { RSVPSubmitActions } from '@/components/wedding/RSVPSubmitActions';
import { ErrorDisplay } from '@/components/wedding/ErrorDisplay';
import { LoadingState } from '@/components/wedding/LoadingState';
import { ErrorState } from '@/components/wedding/ErrorState';
import Link from 'next/link';

export default function HouseholdRSVPPage({
  params,
}: {
  params: Promise<{ householdId: string }>
}) {
  const router = useRouter();
  const [resolvedParams, setResolvedParams] = React.useState<{ householdId: string } | null>(null);

  // Resolve the params promise
  React.useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  // Controller - manages business logic and state
  const {
    household,
    loading,
    error,
    submitting,
    rsvpData,
    shouldRedirect,
    handleGuestAttendanceChange,
    handleGuestDietaryChange,
    handleMessageChange,
    submitRSVP,
  } = useHouseholdRSVPController(resolvedParams?.householdId || '');

  // Handle redirects from controller
  useEffect(() => {
    if (shouldRedirect) {
      router.push(shouldRedirect);
    }
  }, [shouldRedirect, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await submitRSVP();
    if (result.success && result.redirectPath) {
      router.push(result.redirectPath);
    }
  };

  // Loading state
  if (loading || !resolvedParams) {
    return <LoadingState />;
  }

  // Error state
  if (error && !household) {
    return <ErrorState error={error} />;
  }

  if (!household) return null;

  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 py-8">
      <div className="container mx-auto max-md:px-2 px-4 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/rsvp" className="inline-flex items-center text-rose-600 hover:text-rose-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Guest Lookup
          </Link>
          
          {/* Household Welcome Header Component */}
          <HouseholdWelcomeHeader household={household} />
        </div>

        {/* Wedding Details Reminder Component */}
        <div className="mb-8">
          <WeddingDetailsReminder />
        </div>

        {/* Error Display Component */}
        <ErrorDisplay error={error} />

        {/* RSVP Form */}
        <Card className="p-8 max-md:p-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Guest List Form Component */}
            <GuestListForm 
              household={household}
              rsvpData={rsvpData}
              onGuestAttendanceChange={handleGuestAttendanceChange}
              onGuestDietaryChange={handleGuestDietaryChange}
            />

            {/* Message Input Component */}
            <MessageInput 
              message={rsvpData.message || ''}
              onMessageChange={handleMessageChange}
            />

            {/* Submit Actions Component */}
            <RSVPSubmitActions 
              submitting={submitting}
              onSubmit={handleSubmit}
            />
          </form>
        </Card>
      </div>
    </div>
  );
}
 