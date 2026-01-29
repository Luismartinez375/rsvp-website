import { Card } from '@/components/ui/card';

interface TestDataDisplayProps {
  show?: boolean;
}

export function TestDataDisplay({ show = true }: TestDataDisplayProps) {
  if (!show) return null;

  return (
    <Card className="mt-8 p-6 bg-gray-50">
      <h3 className="font-semibold text-gray-800 mb-4">Test Data (for development):</h3>
      <div className="text-sm text-gray-600 space-y-2">
        <p><strong>John Smith:</strong> email: john.smith@email.com OR zip: 12345</p>
        <p><strong>Emily Johnson:</strong> email: emily.johnson@email.com OR zip: 67890</p>
        <p><strong>Robert Brown:</strong> email: robert.brown@email.com OR zip: 54321</p>
      </div>
    </Card>
  );
}