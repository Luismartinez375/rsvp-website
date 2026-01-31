import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Mail, MapPin } from 'lucide-react';
import { GuestLookupRequest } from '@/models/wedding';

interface GuestLookupFormProps {
  formData: GuestLookupRequest;
  onInputChange: (field: keyof GuestLookupRequest, value: string) => void;
}

export function GuestLookupForm({ formData, onInputChange }: GuestLookupFormProps) {
  return (
    <div className="space-y-6">
      {/* First Name */}
      <div className="space-y-2">
        <Label htmlFor="firstName" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          First Name *
        </Label>
        <Input
          id="firstName"
          value={formData.firstName}
          onChange={(e) => onInputChange('firstName', e.target.value)}
          placeholder="Enter your first name"
          required
          className="text-lg p-3"
        />
      </div>

      {/* Last Name */}
      <div className="space-y-2">
        <Label htmlFor="lastName" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          Last Name *
        </Label>
        <Input
          id="lastName"
          value={formData.lastName}
          onChange={(e) => onInputChange('lastName', e.target.value)}
          placeholder="Enter your last name"
          required
          className="text-lg p-3"
        />
      </div>

      {/* Identifier Type Selection */}
      <div className="space-y-4">
        <Label className="text-base font-medium">
          How would you like to verify your identity? *
        </Label>
        <Select 
          value={formData.identifierType}
          onValueChange={(value) => onInputChange('identifierType', value)}
        >
          <SelectTrigger className="text-lg w-full p-3">
            <SelectValue placeholder="Choose verification method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="email">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-rose-600" />
                Email Address
              </div>
            </SelectItem>
            <SelectItem value="zipCode">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-rose-600" />
                Zip Code
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Identifier Input */}
      <div className="space-y-2">
        <Label htmlFor="identifier">
          {formData.identifierType === 'email' ? 'Email Address *' : 'Zip Code *'}
        </Label>
        <Input
          id="identifier"
          type={formData.identifierType === 'email' ? 'email' : 'text'}
          value={formData.identifier}
          onChange={(e) => onInputChange('identifier', e.target.value)}
          placeholder={
            formData.identifierType === 'email' 
              ? 'Enter the email used for your invitation'
              : 'Enter your 5-digit zip code'
          }
          required
          className="text-lg p-3"
        />
      </div>

      {/* Help Text */}
      <div className="bg-rose-50 p-4 rounded-lg">
        <p className="text-sm text-rose-800">
          <strong>Need help?</strong> Use the same name and {formData.identifierType === 'email' ? 'email address' : 'zip code'} that was on your wedding invitation.
        </p>
      </div>
    </div>
  );
}