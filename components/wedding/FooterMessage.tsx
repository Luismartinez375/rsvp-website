import { WeddingDetails } from '@/models/wedding';

interface FooterMessageProps {
  weddingDetails: WeddingDetails;
}

export function FooterMessage({ weddingDetails }: FooterMessageProps) {
  return (
    <section className="py-12 text-center">
      <div className="max-w-xl mx-auto">
        <p className="text-lg text-gray-600 italic font-light leading-relaxed">
          "{weddingDetails.details.quote}"
        </p>
        <p className="text-sm text-gray-500 mt-4">
          We can't wait to see you there! ❤️
        </p>
      </div>
    </section>
  );
}