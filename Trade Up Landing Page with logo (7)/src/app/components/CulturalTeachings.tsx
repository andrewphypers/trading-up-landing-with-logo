import { Trees, Users, Sparkles, Mountain } from "lucide-react";
import { TradingUpLogo } from "./TradingUpLogo";

export function CulturalTeachings() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <TradingUpLogo size={80} />
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Indigenous <span className="text-orange-600">Cultural Teachings</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Restoring connection to land, community, and culture through traditional teachings and practices that honor indigenous heritage and wisdom.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-orange-100">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Trees className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl mb-4">Connection to Land</h3>
            <p className="text-gray-600">
              Learn traditional practices that foster deep respect and relationship with the natural world, grounding participants in the land and its teachings.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-orange-100">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl mb-4">Community Healing</h3>
            <p className="text-gray-600">
              Build meaningful connections through collective learning, sharing circles, and community gatherings that reinforce belonging and support.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-orange-100">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl mb-4">Traditional Wisdom</h3>
            <p className="text-gray-600">
              Access teachings from elders and cultural practitioners who share knowledge passed down through generations, offering guidance and perspective.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-orange-100">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Mountain className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-2xl mb-4">Spiritual Growth</h3>
            <p className="text-gray-600">
              Explore cultural ceremonies and practices that nurture spiritual wellness, identity, and a sense of purpose rooted in indigenous traditions.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-10 rounded-lg">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl mb-6 text-center">Honoring Our Roots, Building Our Future</h3>
            <p className="text-xl text-orange-100 mb-6">
              Cultural teachings are woven throughout our program, recognizing that healing and growth are deeply connected to cultural identity and community. These teachings provide a foundation of strength, resilience, and belonging that supports every participant's journey.
            </p>
            <p className="text-lg text-orange-100">
              By integrating indigenous wisdom with practical skills training, we create a holistic path that honors where participants come from while empowering them to build the future they envision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
