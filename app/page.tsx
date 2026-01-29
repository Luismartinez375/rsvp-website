'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useWeddingController } from '@/controllers/weddingController';
import { HeroSection } from '@/components/wedding/HeroSection';
import { EventDetails } from '@/components/wedding/EventDetails';
import { RSVPSection } from '@/components/wedding/RSVPSection';
import { FooterMessage } from '@/components/wedding/FooterMessage';
import { Spinner } from '@/components/ui/spinner';

export default function Home() {
  const router = useRouter();

  // Controller - manages business logic and state
  const {
    weddingDetails,
    loading,
    error,
    formatDate,
    formatTime,
    isRSVPDeadlinePassed,
    getDaysUntilWedding,
  } = useWeddingController();

  // Handle RSVP click action
  const handleRSVPClick = () => {
    router.push('/rsvp');
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <Spinner className="h-8 w-8 text-rose-600 mb-4" />
          <p className="text-gray-600">Loading wedding details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !weddingDetails) {
    return (
      <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Failed to load wedding details'}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="text-rose-600 underline"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // Main view - composed of smaller view components
  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50">
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section View Component */}
        <HeroSection 
          weddingDetails={weddingDetails}
          daysUntilWedding={getDaysUntilWedding()}
        />

        {/* Event Details View Component */}
        <EventDetails 
          weddingDetails={weddingDetails}
          formatDate={formatDate}
          formatTime={formatTime}
        />

        {/* RSVP Section View Component */}
        <RSVPSection 
          weddingDetails={weddingDetails}
          isDeadlinePassed={isRSVPDeadlinePassed()}
          formatDate={formatDate}
          onRSVPClick={handleRSVPClick}
        />

        {/* Footer Message View Component */}
        <FooterMessage weddingDetails={weddingDetails} />
      </main>
    </div>
  );
}
