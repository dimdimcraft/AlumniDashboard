import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SpendingPatternProps {
  alumniId: string;
}

const dailyData = [
  { date: '2024-01-01', amount: 15000 },
  { date: '2024-01-02', amount: 22000 },
  { date: '2024-01-03', amount: 18500 },
  { date: '2024-01-04', amount: 31000 },
  { date: '2024-01-05', amount: 12000 },
  { date: '2024-01-06', amount: 28000 },
  { date: '2024-01-07', amount: 25000 },
  { date: '2024-01-08', amount: 19500 },
  { date: '2024-01-09', amount: 33000 },
  { date: '2024-01-10', amount: 26500 }
];

const categoryData = [
  { category: 'Food & Beverage', amount: 85000 },
  { category: 'Entertainment', amount: 45000 },
  { category: 'Shopping', amount: 38000 },
  { category: 'Transportation', amount: 22192 },
  { category: 'Other', amount: 10000 }
];

export function SpendingPattern({ alumniId }: SpendingPatternProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Daily Transaction Trend */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Transaction Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(value) => `Rp ${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Amount']}
              contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="#4F6DFF" 
              strokeWidth={2}
              dot={{ fill: '#4F6DFF', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Spending by Category */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Spending by Category</h3>
          <p className="text-sm text-gray-500">Where does the money go?</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              type="number"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(value) => `Rp ${(value / 1000).toFixed(0)}k`}
            />
            <YAxis 
              type="category"
              dataKey="category" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              width={120}
            />
            <Tooltip 
              formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Spending']}
              contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
            />
            <Bar 
              dataKey="amount" 
              fill="#4F6DFF" 
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
