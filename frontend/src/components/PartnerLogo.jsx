import { useState } from "react";

/**
 * Renders an external partner logo with clean containment and SVG badge fallback.
 */
export default function PartnerLogo({ name, logoUrl, fallbackBadge }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="w-full h-16 sm:h-20 bg-white rounded-lg p-2.5 flex items-center justify-center border border-gray-100 mb-3 overflow-hidden">
      {logoUrl && !failed ? (
        <img
          src={logoUrl}
          alt={`${name} logo`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        fallbackBadge
      )}
    </div>
  );
}
