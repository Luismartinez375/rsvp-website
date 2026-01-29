import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

interface GuestLookupActionsProps {
  isLoading: boolean;
  onSubmit: (e: React.FormEvent<Element>) => Promise<void>;
}

export function GuestLookupActions({ isLoading, onSubmit }: GuestLookupActionsProps) {
  return (
    <Button 
      type="submit" 
      size="lg" 
      className="w-full bg-rose-600 hover:bg-rose-700 text-lg p-6"
      disabled={isLoading}
      onClick={onSubmit}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          Searching...
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4" />
          Find My Invitation
        </div>
      )}
    </Button>
  );
}