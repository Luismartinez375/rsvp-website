'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GuestLookupRequest } from '@/models/wedding';
import { useGuestLookupController } from '@/controllers/weddingController';
import { Card } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { GuestLookupForm } from '@/components/wedding/GuestLookupForm';
import { GuestLookupActions } from '@/components/wedding/GuestLookupActions';
import { ErrorDisplay } from '@/components/wedding/ErrorDisplay';
import { TestDataDisplay } from '@/components/wedding/TestDataDisplay';
import Link from 'next/link';

export default function RSVPLookupPage() {
  const router = useRouter();
  
  // Controller - manages business logic and state
  const {
    isLoading,
    error,
    foundHousehold,
    lookupGuest,
    clearError,
    validateForm,
  } = useGuestLookupController();

  // Local form state (view state)
  const [formData, setFormData] = useState<GuestLookupRequest>({
    firstName: '',
    lastName: '',
    identifier: '',
    identifierType: 'email',
  });

  const handleInputChange = (field: keyof GuestLookupRequest, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation through controller
    if (!validateForm(formData)) {
      return;
    }

    // Business logic handled by controller
    const result = await lookupGuest(formData);
    
    if (result.success && result.household) {
      // Navigate to household RSVP form
      router.push(`/rsvp/${result.household.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 py-8">
      <div className="container mx-auto px-4 max-w-lg">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-rose-600 hover:text-rose-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Wedding Details
          </Link>
          <h1 className="text-4xl font-serif text-gray-800 text-center mb-2">Find Your Invitation</h1>
          <p className="text-center text-gray-600">
            Please enter your information to access your RSVP form
          </p>
        </div>

        {/* Error Display Component */}
        <ErrorDisplay error={error} />

        {/* Lookup Form */}
        <Card className="p-8">
          <form onSubmit={handleSubmit}>
            {/* Guest Lookup Form Component */}
            <GuestLookupForm 
              formData={formData}
              onInputChange={handleInputChange}
            />
            
            <div className="mt-6">
              {/* Guest Lookup Actions Component */}
              <GuestLookupActions 
                isLoading={isLoading}
                onSubmit={handleSubmit}
              />
            </div>
          </form>
        </Card>

        {/* Test Data Display Component */}
        <TestDataDisplay />
      </div>
    </div>
  );
}
