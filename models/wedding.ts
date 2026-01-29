// Model - Data structures and types
export interface WeddingDetails {
  couple: {
    bride: string;
    groom: string;
  };
  date: {
    ceremony: Date;
    reception: Date;
    rsvpDeadline: Date;
  };
  venue: {
    name: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
    };
  };
  details: {
    description: string;
    quote: string;
  };
}

export interface RSVPResponse {
  id?: string;
  householdId: string;
  respondingGuests: {
    guestId: string;
    name: string;
    attending: boolean;
    dietaryRestrictions?: string;
  }[];
  totalAttending: number;
  message?: string;
  createdAt?: Date;
}

export interface GuestLookupRequest {
  firstName: string;
  lastName: string;
  identifier: string; // email or zipCode
  identifierType: 'email' | 'zipCode';
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  householdId: string;
  isMainContact: boolean;
}

export interface Household {
  id: string;
  mainContactName: string;
  email: string;
  zipCode: string;
  guests: Guest[];
  maxGuests: number;
  rsvpStatus: 'pending' | 'submitted';
  rsvpResponse?: RSVPResponse;
}

// Mock data (in a real app, this would come from a database/API)
export const weddingData: WeddingDetails = {
  couple: {
    bride: 'Sarah',
    groom: 'Michael',
  },
  date: {
    ceremony: new Date('2027-06-15T16:00:00'),
    reception: new Date('2027-06-15T18:00:00'),
    rsvpDeadline: new Date('2027-05-01T23:59:59'),
  },
  venue: {
    name: 'Sunset Gardens',
    address: {
      street: '1234 Wedding Lane',
      city: 'City',
      state: 'ST',
      zipCode: '12345',
    },
  },
  details: {
    description: 'Together with our families, we invite you to celebrate our wedding',
    quote: 'Love is not just looking at each other, it\'s looking in the same direction together.',
  },
};

// Mock household data for lookup (in real app, this would be from database)
export const mockHouseholds: Household[] = [
  {
    id: 'hh-001',
    mainContactName: 'John Smith',
    email: 'john.smith@email.com',
    zipCode: '12345',
    maxGuests: 2,
    rsvpStatus: 'pending',
    guests: [
      {
        id: 'g-001',
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        householdId: 'hh-001',
        isMainContact: true,
      },
      {
        id: 'g-002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        householdId: 'hh-001',
        isMainContact: false,
      },
    ],
  },
  {
    id: 'hh-002',
    mainContactName: 'Emily Johnson',
    email: 'emily.johnson@email.com',
    zipCode: '67890',
    maxGuests: 1,
    rsvpStatus: 'pending',
    guests: [
      {
        id: 'g-003',
        firstName: 'Emily',
        lastName: 'Johnson',
        email: 'emily.johnson@email.com',
        householdId: 'hh-002',
        isMainContact: true,
      },
    ],
  },
  {
    id: 'hh-003',
    mainContactName: 'Robert Brown',
    email: 'robert.brown@email.com',
    zipCode: '54321',
    maxGuests: 2,
    rsvpStatus: 'pending',
    guests: [
      {
        id: 'g-004',
        firstName: 'Robert',
        lastName: 'Brown',
        email: 'robert.brown@email.com',
        householdId: 'hh-003',
        isMainContact: true,
      },
      {
        id: 'g-005',
        firstName: 'Lisa',
        lastName: 'Brown',
        email: 'robert.brown@email.com',
        householdId: 'hh-003',
        isMainContact: false,
      },
    ],
  },
];

// API functions (Model layer for data operations)
export const weddingAPI = {
  async getWeddingDetails(): Promise<WeddingDetails> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => resolve(weddingData), 100);
    });
  },

  async lookupGuest(lookupData: GuestLookupRequest): Promise<{ success: boolean; household?: Household; message: string }> {
    // Simulate API call for guest lookup
    return new Promise((resolve) => {
      setTimeout(() => {
        const { firstName, lastName, identifier, identifierType } = lookupData;
        
        // Find matching household
        const household = mockHouseholds.find(hh => {
          // Check if any guest matches the name
          const guestMatch = hh.guests.some(guest => 
            guest.firstName.toLowerCase() === firstName.toLowerCase() && 
            guest.lastName.toLowerCase() === lastName.toLowerCase()
          );
          
          if (!guestMatch) return false;
          
          // Check identifier (email or zipCode)
          if (identifierType === 'email') {
            return hh.email.toLowerCase() === identifier.toLowerCase();
          } else {
            return hh.zipCode === identifier;
          }
        });
        
        if (household) {
          resolve({
            success: true,
            household,
            message: 'Guest found! Redirecting to RSVP form...',
          });
        } else {
          resolve({
            success: false,
            message: 'We could not find your invitation. Please check your name, email, and zip code and try again.',
          });
        }
      }, 800);
    });
  },

  async getHouseholdById(householdId: string): Promise<Household | null> {
    // Simulate API call to get household by ID
    return new Promise((resolve) => {
      setTimeout(() => {
        const household = mockHouseholds.find(hh => hh.id === householdId);
        resolve(household || null);
      }, 300);
    });
  },

  async submitRSVP(rsvp: RSVPResponse): Promise<{ success: boolean; message: string; confirmationCode?: string }> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('RSVP submitted:', rsvp);
        
        // Update household status
        const household = mockHouseholds.find(hh => hh.id === rsvp.householdId);
        if (household) {
          household.rsvpStatus = 'submitted';
          household.rsvpResponse = rsvp;
        }
        
        const confirmationCode = `WED-${Date.now().toString().slice(-6)}`;
        
        resolve({
          success: true,
          message: 'Thank you for your RSVP!',
          confirmationCode,
        });
      }, 1000);
    });
  },

  async getRSVPList(): Promise<RSVPResponse[]> {
    // Simulate API call for admin view
    return new Promise((resolve) => {
      setTimeout(() => resolve([]), 500);
    });
  },
};