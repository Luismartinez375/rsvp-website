import React from 'react';
import { Button } from '@/components/ui/button';

interface RSVPSubmitActionsProps {
  submitting: boolean;
  onSubmit: (e: React.FormEvent<Element>) => Promise<void>;
}

export function RSVPSubmitActions({ submitting, onSubmit }: RSVPSubmitActionsProps) {
  return (
    <div className="text-center">
      <Button 
        type="submit" 
        size="lg" 
        className="w-full bg-rose-600 hover:bg-rose-700 text-lg p-6"
        disabled={submitting}
        onClick={onSubmit}
      >
        {submitting ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Submitting RSVP...
          </div>
        ) : (
          'Submit RSVP'
        )}
      </Button>
      
      <p className="text-sm text-gray-500 mt-4">
        Please respond by May 1st, 2027
      </p>
    </div>
  );
}