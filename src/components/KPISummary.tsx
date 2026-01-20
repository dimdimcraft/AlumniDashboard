interface KPICardProps {
  title: string;
  value: string;
  alumniId: string;
  color?: string;
}

function KPICard({ title, value, alumniId, color = '#4F6DFF' }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm text-gray-600">{title}</p>
        <div 
          className="w-2 h-2 rounded-full" 
          style={{ backgroundColor: color }}
        />
      </div>
      <p className="text-3xl font-semibold text-gray-900 mb-2">{value}</p>
      <p className="text-sm text-gray-500">{alumniId}</p>
    </div>
  );
}

interface KPISummaryProps {
  alumniId: string;
}

export function KPISummary({ alumniId }: KPISummaryProps) {
  const kpis = [
    {
      title: 'Total Spending',
      value: 'Rp 200,192',
      color: '#EF4444'
    },
    {
      title: 'Non-Essential Spending Ratio',
      value: '99.97%',
      color: '#F59E0B'
    },
    {
      title: 'Spending vs Income Alignment',
      value: '4.45%',
      color: '#10B981'
    },
    {
      title: 'Late-Night Spending Ratio',
      value: '0.05%',
      color: '#6366F1'
    },
    {
      title: 'Transaction Frequency',
      value: '8 trx/alumni',
      color: '#8B5CF6'
    },
    {
      title: 'Cashless Dependency Ratio',
      value: '99.99%',
      color: '#EC4899'
    },
    {
      title: 'Digital Spending Dominance',
      value: '99.95%',
      color: '#14B8A6'
    },
    {
      title: 'Paylater Usage Rate',
      value: '16.67%',
      color: '#F97316'
    },
    {
      title: 'Subscription Intensity',
      value: '3 trx',
      color: '#06B6D4'
    },
    {
      title: 'Promo Sensitivity',
      value: '16.67%',
      color: '#84CC16'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {kpis.map((kpi, index) => (
        <KPICard
          key={index}
          title={kpi.title}
          value={kpi.value}
          alumniId={alumniId}
          color={kpi.color}
        />
      ))}
    </div>
  );
}
