import { Button } from "@/app/components/ui/button";
import { Phone, MapPin } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-orange-600 to-orange-700 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl text-orange-100 mb-12 max-w-3xl mx-auto">
            Trading Up is here to support you on your journey to recovery and a successful career in the trades. Take the first step today.
          </p>
          
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6">
              <Phone className="h-8 w-8 flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm text-orange-200">Call Us Today</p>
                <p className="text-3xl font-semibold">250-977-5392</p>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-orange-50 text-xl px-12 py-8"
              onClick={() => window.location.href = 'tel:+1-250-977-5392'}
            >
              <Phone className="mr-3 h-6 w-6" />
              Call Now
            </Button>

            <div className="flex items-center gap-3 mt-4">
              <MapPin className="h-5 w-5 text-orange-200" />
              <p className="text-orange-100">Serving communities across Canada</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}