import { useState } from "react";

/**
 * Renders an external partner logo with optional secondary URL and SVG badge fallback.
 */
export default function PartnerLogo({
  name,
  logoUrl,
  fallbackUrl,
  fallbackBadge,
}) {
  const [attempt, setAttempt] = useState(0);

  const activeUrl =
    attempt === 0 ? logoUrl : attempt === 1 ? fallbackUrl : null;

  const handleError = () => {
    if (attempt === 0 && fallbackUrl) {
      setAttempt(1);
    } else {
      setAttempt(2);
    }
  };

  return (
    <div className="w-full h-16 sm:h-20 bg-white rounded-lg p-2.5 flex items-center justify-center border border-gray-100 mb-3 overflow-hidden">
      {activeUrl ? (
        <img
          src={activeUrl}
          alt={`${name} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleError}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        fallbackBadge
      )}
    </div>
  );
}
