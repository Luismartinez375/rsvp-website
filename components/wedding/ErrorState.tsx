import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ErrorStateProps {
  error: string;
  actionLink?: string;
  actionText?: string;
}

export function ErrorState({ 
  error, 
  actionLink = "/rsvp", 
  actionText = "Try Again" 
}: ErrorStateProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <h1 className="text-2xl font-serif text-gray-800 mb-4">Invitation Not Found</h1>
        <p className="text-gray-600 mb-6">{error}</p>
        <Link href={actionLink}>
          <Button className="w-full bg-rose-600 hover:bg-rose-700">
            {actionText}
          </Button>
        </Link>
      </Card>
    </div>
  );
}