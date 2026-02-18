import { Button } from "@/app/components/ui/button";
import { Phone } from "lucide-react";
import { TradingUpLogo } from "./TradingUpLogo";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1660148515700-d81ae98a0505?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxha2UlMjBiYWNrZHJvcHxlbnwxfHx8fDE3Njg4MzQxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mountain and lake backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-white">
        <div className="max-w-3xl">
          <TradingUpLogo size={140} className="mb-8" />
          <h1 className="text-5xl md:text-7xl mb-6">
            Build Your Future with <span className="text-orange-500">Trading Up</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            A trades-based recovery program empowering Canadians in the criminal justice system to reclaim their lives through skill development, addiction support, and meaningful employment.
          </p>
          <Button 
            size="lg" 
            className="bg-orange-600 hover:bg-orange-700 text-lg px-8"
            onClick={() => window.location.href = 'tel:+1-604-555-0123'}
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Us: (604) 555-0123
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
        </div>
      </div>
    </section>
  );
}