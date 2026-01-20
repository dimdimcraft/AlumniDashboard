import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface TimeBehaviorProps {
  alumniId: string;
}

const hourlyData = [
  { hour: '0', count: 0 },
  { hour: '1', count: 0 },
  { hour: '2', count: 0 },
  { hour: '3', count: 0 },
  { hour: '4', count: 0 },
  { hour: '5', count: 0 },
  { hour: '6', count: 0 },
  { hour: '7', count: 1 },
  { hour: '8', count: 2 },
  { hour: '9', count: 1 },
  { hour: '10', count: 0 },
  { hour: '11', count: 1 },
  { hour: '12', count: 2 },
  { hour: '13', count: 1 },
  { hour: '14', count: 0 },
  { hour: '15', count: 0 },
  { hour: '16', count: 0 },
  { hour: '17', count: 0 },
  { hour: '18', count: 0 },
  { hour: '19', count: 0 },
  { hour: '20', count: 0 },
  { hour: '21', count: 0 },
  { hour: '22', count: 0 },
  { hour: '23', count: 0 }
];

const lateNightData = [
  { name: 'Normal Transactions', value: 8, color: '#4F6DFF' },
  { name: 'Late-Night Transactions', value: 0, color: '#9CA3AF' }
];

export function TimeBehavior({ alumniId }: TimeBehaviorProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Transaction Time Distribution */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Transaction Time Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="hour" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              label={{ value: 'Hour (0-23)', position: 'insideBottom', offset: -5, fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              label={{ value: 'Transactions', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#6B7280' }}
            />
            <Tooltip 
              formatter={(value: number) => [value, 'Count']}
              contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB' }}
            />
            <Bar 
              dataKey="count" 
              fill="#4F6DFF" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Late-Night vs Normal */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Late-Night vs Normal Transactions</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={lateNightData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {lateNightData.map((entry, index) => (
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
    </div>
  );
}
