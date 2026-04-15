import { TrendingUp, Users, IndianRupee, Package } from 'lucide-react';

const revenueSeries = [
  { month: 'May 23', value: 24 },
  { month: 'Jun 23', value: 20 },
  { month: 'Jul 23', value: 18 },
  { month: 'Aug 23', value: 22 },
  { month: 'Sep 23', value: 24 },
  { month: 'Oct 23', value: 25 },
  { month: 'Nov 23', value: 26 },
  { month: 'Dec 23', value: 26 },
  { month: 'Jan 24', value: 23 },
  { month: 'Feb 24', value: 25 },
  { month: 'Mar 24', value: 20 },
  { month: 'Apr 24', value: 19 },
];

const RevenueAreaChart = () => {
  const chartWidth = 860;
  const chartHeight = 280;
  const padding = { top: 18, right: 24, bottom: 46, left: 42 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;
  const maxValue = 30;
  const minValue = 0;

  const xForIndex = (index) => padding.left + (index / (revenueSeries.length - 1)) * innerWidth;
  const yForValue = (value) => padding.top + ((maxValue - value) / (maxValue - minValue)) * innerHeight;

  const linePath = revenueSeries
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${xForIndex(index)} ${yForValue(point.value)}`)
    .join(' ');

  const areaPath = `${linePath} L${xForIndex(revenueSeries.length - 1)} ${padding.top + innerHeight} L${xForIndex(0)} ${padding.top + innerHeight} Z`;
  const yTicks = [0, 10, 20, 30];

  return (
    <div
      style={{
        background: '#f6f8fc',
        border: '1px solid #e6ebf4',
        borderRadius: '14px',
        padding: '1rem',
        width: '100%',
      }}
    >
      <h4 style={{ marginBottom: '0.2rem', fontSize: '0.95rem', fontWeight: '600', color: '#2f3d5c' }}>
        Revenue generated from online sales
      </h4>
      <p style={{ marginBottom: '0.6rem', fontSize: '0.78rem', color: '#8a95ab' }}>
        Percentage of all revenue generated through online checkouts
      </p>

      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6f89f7" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6f89f7" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => (
          <line
            key={tick}
            x1={padding.left}
            x2={chartWidth - padding.right}
            y1={yForValue(tick)}
            y2={yForValue(tick)}
            stroke="#d9dfed"
            strokeWidth="1"
          />
        ))}

        {yTicks.map((tick) => (
          <text
            key={`label-${tick}`}
            x={padding.left - 10}
            y={yForValue(tick) + 4}
            fontSize="11"
            textAnchor="end"
            fill="#8a95ab"
          >
            {tick}%
          </text>
        ))}

        <path d={areaPath} fill="url(#revenueFill)" />
        <path d={linePath} fill="none" stroke="#5f7dee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {revenueSeries.map((point, index) => (
          <circle
            key={`${point.month}-${point.value}`}
            cx={xForIndex(index)}
            cy={yForValue(point.value)}
            r="4"
            fill="#ffffff"
            stroke="#5f7dee"
            strokeWidth="2"
          />
        ))}

        {revenueSeries.map((point, index) =>
          index % 2 === 0 ? (
            <text key={`month-${point.month}`} x={xForIndex(index)} y={chartHeight - 12} fontSize="11" textAnchor="middle" fill="#8a95ab">
              {point.month}
            </text>
          ) : null
        )}
      </svg>
    </div>
  );
};

const Dashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '\u20B945,23,189.00', change: '+20.1%', icon: <IndianRupee size={24} color="var(--success)" /> },
    { label: 'Active Users', value: '2,350', change: '+15.2%', icon: <Users size={24} color="var(--accent-light)" /> },
    { label: 'Total Orders', value: '1,205', change: '+5.4%', icon: <Package size={24} color="var(--warning)" /> },
    { label: 'Conversion Rate', value: '3.8%', change: '+1.2%', icon: <TrendingUp size={24} color="var(--accent-primary)" /> },
  ];

  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>
      
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
            <div className="flex-between" style={{ marginBottom: '1rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500' }}>{stat.label}</span>
              <div style={{ padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
                {stat.icon}
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'Outfit' }}>{stat.value}</div>
            <div style={{ color: 'var(--success)', fontSize: '0.875rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
               <TrendingUp size={14} /> {stat.change} <span style={{ color: 'var(--text-muted)' }}>from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
         <div className="glass-card">
            <h3 style={{ marginBottom: '1rem' }}>Revenue Analytics</h3>
            <RevenueAreaChart />
         </div>
         <div className="glass-card">
            <h3 style={{ marginBottom: '1rem' }}>Recent Orders</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {[1,2,3,4,5].map(i => (
                 <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-glass)' }}>
                    <div>
                      <div style={{ fontWeight: '500' }}>Order #{8930 + i}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Just now</div>
                    </div>
                    <div style={{ fontWeight: 'bold' }}>\u20B94,500.00</div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
