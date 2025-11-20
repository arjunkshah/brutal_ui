import React from 'react';
import NeoButton from './NeoButton';
import { Check } from 'lucide-react';

const PricingCard: React.FC<{ title: string; price: string; features: string[]; recommended?: boolean; color: string }> = ({ 
  title, price, features, recommended = false, color 
}) => (
  <div className={`relative border-4 border-black p-8 flex flex-col ${recommended ? 'bg-white shadow-neo-lg scale-105 z-10' : 'bg-neo-bg shadow-neo'}`}>
    {recommended && (
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-neo-black text-white px-6 py-2 font-bold border-2 border-black -rotate-2 shadow-sm">
        MOST POPULAR
      </div>
    )}
    
    <div className={`inline-block px-4 py-1 border-2 border-black font-bold text-sm uppercase mb-4 self-start ${color}`}>
      {title}
    </div>
    
    <div className="mb-8">
      <span className="text-6xl font-black">{price}</span>
      <span className="text-xl font-bold text-gray-500">/mo</span>
    </div>

    <ul className="space-y-4 mb-8 flex-1">
      {features.map((feat, i) => (
        <li key={i} className="flex items-center font-bold">
          <div className="bg-neo-green border-2 border-black p-1 mr-3">
            <Check size={16} strokeWidth={4} />
          </div>
          {feat}
        </li>
      ))}
    </ul>

    <NeoButton className={`w-full ${recommended ? 'bg-neo-black text-white hover:bg-neo-pink hover:text-black' : 'bg-white hover:bg-neo-yellow'}`}>
      CHOOSE PLAN
    </NeoButton>
  </div>
);

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-neo-yellow border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="font-display font-black text-5xl md:text-7xl mb-6">
            SIMPLE PRICING
          </h2>
          <p className="text-xl font-bold">
            No hidden fees. No nonsense. Just pick a plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <PricingCard 
            title="Hobby" 
            price="$0" 
            features={["1 Project", "Community Support", "Basic Analytics", "48h Response Time"]}
            color="bg-neo-blue"
          />
          <PricingCard 
            title="Pro" 
            price="$29" 
            features={["Unlimited Projects", "Priority Support", "Advanced Analytics", "1h Response Time", "Custom Domain"]}
            recommended={true}
            color="bg-neo-pink"
          />
          <PricingCard 
            title="Enterprise" 
            price="$99" 
            features={["Unlimited Everything", "24/7 Dedicated Support", "Custom Integrations", "SLA Guarantee", "On-premise Option"]}
            color="bg-neo-green"
          />
        </div>
      </div>
    </section>
  );
};

export default Pricing;