// Controller - Business logic and state management
import { useState, useEffect } from 'react';
import { WeddingDetails, RSVPResponse, weddingAPI, GuestLookupRequest, Household } from '@/models/wedding';

// Custom hook for wedding data management (Controller)
export function useWeddingController() {
  const [weddingDetails, setWeddingDetails] = useState<WeddingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load wedding details on mount
  useEffect(() => {
    loadWeddingDetails();
  }, []);

  const loadWeddingDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const details = await weddingAPI.getWeddingDetails();
      setWeddingDetails(details);
    } catch (err) {
      setError('Failed to load wedding details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const isRSVPDeadlinePassed = (): boolean => {
    if (!weddingDetails) return false;
    return new Date() > weddingDetails.date.rsvpDeadline;
  };

  const getDaysUntilWedding = (): number => {
    if (!weddingDetails) return 0;
    const today = new Date();
    const weddingDate = weddingDetails.date.ceremony;
    const diffTime = weddingDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return {
    // State
    weddingDetails,
    loading,
    error,

    // Actions
    loadWeddingDetails,

    // Computed values
    formatDate,
    formatTime,
    isRSVPDeadlinePassed,
    getDaysUntilWedding,
  };
}

// RSVP Controller hook
export function useRSVPController() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

  const submitRSVP = async (rsvpData: RSVPResponse) => {
    try {
      setIsSubmitting(true);
      setSubmitResult(null);
      
      const result = await weddingAPI.submitRSVP({
        ...rsvpData,
        createdAt: new Date(),
      });
      
      setSubmitResult(result);
      return result;
    } catch (err) {
      const errorResult = {
        success: false,
        message: 'Failed to submit RSVP. Please try again.',
      };
      setSubmitResult(errorResult);
      console.error(err);
      return errorResult;
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearResult = () => {
    setSubmitResult(null);
  };

  return {
    // State
    isSubmitting,
    submitResult,

    // Actions
    submitRSVP,
    clearResult,
  };
}

// Guest Lookup Controller hook
export function useGuestLookupController() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [foundHousehold, setFoundHousehold] = useState<Household | null>(null);

  const lookupGuest = async (lookupData: GuestLookupRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      setFoundHousehold(null);

      const result = await weddingAPI.lookupGuest(lookupData);
      
      if (result.success && result.household) {
        setFoundHousehold(result.household);
        return result;
      } else {
        setError(result.message);
        return result;
      }
    } catch (err) {
      const errorMessage = 'An error occurred during lookup. Please try again.';
      setError(errorMessage);
      console.error(err);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const validateForm = (formData: GuestLookupRequest): boolean => {
    return !!(
      formData.firstName.trim() &&
      formData.lastName.trim() &&
      formData.identifier.trim()
    );
  };

  return {
    // State
    isLoading,
    error,
    foundHousehold,

    // Actions
    lookupGuest,
    clearError,

    // Utilities
    validateForm,
  };
}

// Household RSVP Controller hook
export function useHouseholdRSVPController(householdId: string) {
  const [household, setHousehold] = useState<Household | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState<string | null>(null);

  const [rsvpData, setRSVPData] = useState<RSVPResponse>({
    householdId,
    respondingGuests: [],
    totalAttending: 0,
    message: '',
  });

  // Load household data
  useEffect(() => {
    if (householdId && householdId.trim() !== '') {
      loadHousehold();
    } else {
      setLoading(false);
      setError('Invalid household ID');
    }
  }, [householdId]);

  const loadHousehold = async () => {
    try {
      setLoading(true);
      setError(null);
      const householdData = await weddingAPI.getHouseholdById(householdId);
      
      if (!householdData) {
        setError('Invitation not found. Please verify your information and try again.');
        return { success: false };
      }

      if (householdData.rsvpStatus === 'submitted') {
        setShouldRedirect(`/rsvp/${householdId}/done`);
        return { success: true, shouldRedirect: true, redirectPath: `/rsvp/${householdId}/done` };
      }

      setHousehold(householdData);
      
      // Initialize RSVP data with all guests
      setRSVPData({
        householdId,
        respondingGuests: householdData.guests.map(guest => ({
          guestId: guest.id,
          name: `${guest.firstName} ${guest.lastName}`,
          attending: false,
          dietaryRestrictions: '',
        })),
        totalAttending: 0,
        message: '',
      });

      return { success: true };
    } catch (err) {
      setError('Failed to load invitation details. Please try again.');
      console.error(err);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const handleGuestAttendanceChange = (guestId: string, attending: boolean) => {
    setRSVPData(prev => {
      const updatedGuests = prev.respondingGuests.map(guest =>
        guest.guestId === guestId ? { ...guest, attending } : guest
      );
      
      const totalAttending = updatedGuests.filter(guest => guest.attending).length;
      
      return {
        ...prev,
        respondingGuests: updatedGuests,
        totalAttending,
      };
    });
  };

  const handleGuestDietaryChange = (guestId: string, dietaryRestrictions: string) => {
    setRSVPData(prev => ({
      ...prev,
      respondingGuests: prev.respondingGuests.map(guest =>
        guest.guestId === guestId ? { ...guest, dietaryRestrictions } : guest
      ),
    }));
  };

  const handleMessageChange = (message: string) => {
    setRSVPData(prev => ({ ...prev, message }));
  };

  const submitRSVP = async () => {
    try {
      setSubmitting(true);
      setError(null);

      const result = await weddingAPI.submitRSVP({
        ...rsvpData,
        createdAt: new Date(),
      });

      if (result.success) {
        return { success: true, redirectPath: `/rsvp/${householdId}/done` };
      } else {
        setError(result.message || 'Failed to submit RSVP. Please try again.');
        return { success: false };
      }
    } catch (err) {
      setError('An error occurred while submitting your RSVP. Please try again.');
      console.error(err);
      return { success: false };
    } finally {
      setSubmitting(false);
    }
  };

  return {
    // State
    household,
    loading,
    error,
    submitting,
    rsvpData,
    shouldRedirect,

    // Actions
    loadHousehold,
    handleGuestAttendanceChange,
    handleGuestDietaryChange,
    handleMessageChange,
    submitRSVP,
  };
}