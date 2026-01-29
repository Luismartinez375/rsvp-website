# Wedding RSVP - MVC Architecture

This wedding RSVP application follows the **Model-View-Controller (MVC)** architectural pattern to separate concerns and maintain clean, scalable code.

## Architecture Overview

### 📊 **Model Layer** (`/models/wedding.ts`)
**Responsibility**: Data structures, types, and data operations

- **Data Types**: `WeddingDetails`, `RSVPResponse` interfaces
- **Mock Data**: Wedding information (couple names, dates, venue, etc.)
- **API Functions**: `weddingAPI` object with methods for:
  - `getWeddingDetails()` - Fetch wedding information
  - `submitRSVP()` - Submit RSVP responses
  - `getRSVPList()` - Get all RSVPs (for admin view)

### 🎮 **Controller Layer** (`/controllers/weddingController.ts`)
**Responsibility**: Business logic, state management, and data flow

#### `useWeddingController()` Hook:
- Manages wedding data loading and state
- Provides utility functions (`formatDate`, `formatTime`, etc.)
- Calculates derived values (`getDaysUntilWedding`, `isRSVPDeadlinePassed`)
- Handles loading and error states

#### `useRSVPController()` Hook:
- Manages RSVP form submission
- Handles loading states during submission
- Manages success/error feedback

### 🖼️ **View Layer** (`/components/wedding/` & `/app/page.tsx`)
**Responsibility**: User interface and presentation

#### Main Page (`/app/page.tsx`):
- Orchestrates all view components
- Uses controller hooks for state management
- Handles user interactions (RSVP button click)

#### View Components:
- **`HeroSection`** - Couple names, countdown, save the date
- **`EventDetails`** - Date, time, location information
- **`RSVPSection`** - RSVP call-to-action and deadline info
- **`FooterMessage`** - Quote and closing message

#### RSVP Form (`/app/rsvp/page.tsx`):
- Complete RSVP form with validation
- Uses RSVP controller for submission
- Handles form state and user feedback

## Key Benefits of This Architecture

### 🔧 **Separation of Concerns**
- **Model**: Pure data and business rules
- **View**: Pure presentation logic
- **Controller**: Coordination between model and view

### 🚀 **Scalability**
- Easy to add new features (guest management, admin panel)
- Components are reusable and testable
- Clear data flow makes debugging easier

### 🔄 **Maintainability**
- Changes to data structure only affect the model
- UI changes only affect view components
- Business logic changes only affect controllers

### 🧪 **Testability**
- Controllers can be unit tested independently
- View components can be tested with mock data
- API functions can be mocked for testing

## Example Usage

```tsx
// In a page component
function WeddingPage() {
  // Controller provides all business logic
  const { weddingDetails, formatDate, isRSVPDeadlinePassed } = useWeddingController();
  
  // View components handle presentation
  return (
    <div>
      <HeroSection weddingDetails={weddingDetails} />
      <RSVPSection 
        isDeadlinePassed={isRSVPDeadlinePassed()} 
        formatDate={formatDate}
      />
    </div>
  );
}
```

## Future Extensions

This architecture makes it easy to add:

- **Admin Dashboard**: New controller + views for managing RSVPs
- **Guest Management**: Extended model with guest lists and invitations
- **Real Database**: Replace mock API with actual database calls
- **Authentication**: Add user management controller
- **Email Notifications**: Add email service to model layer
- **Photo Gallery**: New view components with photo controller

## File Structure

```
/models/
  wedding.ts          # Data types and API functions

/controllers/
  weddingController.ts # Business logic hooks

/components/wedding/
  HeroSection.tsx     # Hero view component
  EventDetails.tsx    # Event details view
  RSVPSection.tsx     # RSVP call-to-action
  FooterMessage.tsx   # Footer view

/app/
  page.tsx           # Main landing page
  rsvp/
    page.tsx         # RSVP form page
```

This MVC pattern ensures your wedding RSVP app is well-organized, maintainable, and ready for future enhancements!