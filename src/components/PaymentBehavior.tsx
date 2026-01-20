import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PaymentBehaviorProps {
  alumniId: string;
}

const cashlessData = [
  { name: 'Cashless', value: 8, color: '#4F6DFF' },
  { name: 'Cash', value: 0, color: '#9CA3AF' }
];

const digitalData = [
  { name: 'Digital Channel', value: 8, color: '#2ECC71' },
  { name: 'Offline Channel', value: 0, color: '#9CA3AF' }
];

const paylaterData = [
  { name: 'Regular Payment', value: 6, color: '#4F6DFF' },
  { name: 'Paylater', value: 2, color: '#F59E0B' }
];

function DonutChart({ title, data }: { title: string; data: typeof cashlessData }) {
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

export function PaymentBehavior({ alumniId }: PaymentBehaviorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DonutChart title="Cash vs Cashless" data={cashlessData} />
      <DonutChart title="Digital vs Offline Channel" data={digitalData} />
      <DonutChart title="Paylater Usage" data={paylaterData} />
    </div>
  );
}
