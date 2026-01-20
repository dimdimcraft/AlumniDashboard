import { useState } from 'react';
import { KPISummary } from './components/KPISummary';
import { FilterPanel } from './components/FilterPanel';
import { SpendingPattern } from './components/SpendingPattern';
import { TimeBehavior } from './components/TimeBehavior';
import { PaymentBehavior } from './components/PaymentBehavior';
import { SubscriptionPromo } from './components/SubscriptionPromo';

export default function App() {
  const [selectedAlumni, setSelectedAlumni] = useState('ALM-1081');

  return (
    <div className="min-h-screen bg-[#F5F6FA] p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-gray-800">
            Alumni Financial Behavior Dashboard – {selectedAlumni}
          </h1>
          <FilterPanel 
            selectedAlumni={selectedAlumni} 
            onAlumniChange={setSelectedAlumni} 
          />
        </div>

        {/* Section A - KPI Summary */}
        <KPISummary alumniId={selectedAlumni} />

        {/* Section B - Spending Pattern */}
        <SpendingPattern alumniId={selectedAlumni} />

        {/* Section C - Time Behavior */}
        <TimeBehavior alumniId={selectedAlumni} />

        {/* Section D - Payment Behavior */}
        <PaymentBehavior alumniId={selectedAlumni} />

        {/* Section E - Subscription & Promo */}
        <SubscriptionPromo alumniId={selectedAlumni} />

        {/* Footer Note */}
        <div className="text-center text-sm text-gray-500 pt-4">
          Dashboard shows financial behavior profile for selected alumni.
        </div>
      </div>
    </div>
  );
}
