import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface MessageInputProps {
  message: string;
  onMessageChange: (message: string) => void;
}

export function MessageInput({ message, onMessageChange }: MessageInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="message">Message for Sarah & Michael (optional)</Label>
      <Textarea
        id="message"
        value={message}
        onChange={(e) => onMessageChange(e.target.value)}
        placeholder="Share your excitement or well wishes!"
        rows={4}
        className="bg-white"
      />
    </div>
  );
}