interface TradingUpLogoProps {
  className?: string;
  size?: number;
}

export function TradingUpLogo({ className = "", size = 120 }: TradingUpLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Trading Up Logo"
    >
      {/* Background Circle with subtle pattern */}
      <circle cx="60" cy="60" r="56" fill="#EA580C" opacity="0.08" />
      
      {/* Outer Ring with Indigenous Pattern Breaks */}
      <circle cx="60" cy="60" r="52" stroke="#EA580C" strokeWidth="2" strokeDasharray="8 4" fill="none" />
      
      {/* Four Directions - Sacred Circle Elements */}
      <g id="four-directions" fill="#EA580C">
        {/* North */}
        <circle cx="60" cy="8" r="3" />
        <path d="M60 8 L60 15" stroke="#EA580C" strokeWidth="2" />
        
        {/* South */}
        <circle cx="60" cy="112" r="3" />
        <path d="M60 112 L60 105" stroke="#EA580C" strokeWidth="2" />
        
        {/* East */}
        <circle cx="112" cy="60" r="3" />
        <path d="M112 60 L105 60" stroke="#EA580C" strokeWidth="2" />
        
        {/* West */}
        <circle cx="8" cy="60" r="3" />
        <path d="M8 60 L15 60" stroke="#EA580C" strokeWidth="2" />
      </g>
      
      {/* Central Feather/Arrow with Indigenous Styling */}
      <g id="sacred-arrow">
        {/* Arrow shaft with traditional notches */}
        <rect x="54" y="40" width="12" height="50" fill="#EA580C" rx="2" />
        <line x1="48" y1="52" x2="72" y2="52" stroke="#F97316" strokeWidth="2" />
        <line x1="48" y1="62" x2="72" y2="62" stroke="#F97316" strokeWidth="2" />
        <line x1="48" y1="72" x2="72" y2="72" stroke="#F97316" strokeWidth="2" />
        <line x1="48" y1="82" x2="72" y2="82" stroke="#F97316" strokeWidth="2" />
        
        {/* Arrowhead - traditional style */}
        <path d="M60 22 L76 42 L60 38 L44 42 Z" fill="#F97316" />
        
        {/* Feather fletching at bottom */}
        <path d="M60 90 L52 100 L60 96 Z" fill="#FB923C" opacity="0.7" />
        <path d="M60 90 L68 100 L60 96 Z" fill="#FB923C" opacity="0.7" />
      </g>
      
      {/* Traditional Diamond Pattern Accents */}
      <g id="diamond-patterns" fill="#FB923C" opacity="0.6">
        {/* Left diamonds */}
        <path d="M25 45 L27 48 L25 51 L23 48 Z" />
        <path d="M25 65 L27 68 L25 71 L23 68 Z" />
        
        {/* Right diamonds */}
        <path d="M95 45 L97 48 L95 51 L93 48 Z" />
        <path d="M95 65 L97 68 L95 71 L93 68 Z" />
      </g>
      
      {/* Traditional Border Pattern Elements */}
      <g id="border-pattern" stroke="#EA580C" strokeWidth="1.5" fill="none">
        {/* Corners with traditional geometric design */}
        <path d="M20 20 L25 20 L25 25" />
        <path d="M100 20 L95 20 L95 25" />
        <path d="M20 100 L25 100 L25 95" />
        <path d="M100 100 L95 100 L95 95" />
      </g>
    </svg>
  );
}