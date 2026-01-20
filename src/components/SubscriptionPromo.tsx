import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface SubscriptionPromoProps {
  alumniId: string;
}

const subscriptionData = [
  { name: 'Subscription', value: 3, color: '#8B5CF6' },
  { name: 'Non-Subscription', value: 5, color: '#9CA3AF' }
];

const promoData = [
  { name: 'With Promo', value: 2, color: '#F59E0B' },
  { name: 'Without Promo', value: 6, color: '#9CA3AF' }
];

function DonutChart({ title, data }: { title: string; data: typeof subscriptionData }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [value, 'Transactions']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value) => <span className="text-sm text-gray-700">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SubscriptionPromo({ alumniId }: SubscriptionPromoProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <DonutChart title="Subscription Transactions" data={subscriptionData} />
      <DonutChart title="Promo Usage" data={promoData} />
    </div>
  );
}
