
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const data = [
  { name: "Field A", value: 40 },
  { name: "Field B", value: 30 },
  { name: "Field C", value: 20 },
  { name: "Field D", value: 27 },
  { name: "Field E", value: 18 },
  { name: "Field F", value: 23 },
  { name: "Field G", value: 34 },
];

interface SimpleBarChartProps {
  title?: string;
  color?: string;
  className?: string;
}

export function SimpleBarChart({
  title,
  color = "#2E7D32",
  className,
}: SimpleBarChartProps) {
  return (
    <div className={className}>
      {title && <h3 className="text-lg font-medium mb-2">{title}</h3>}
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id={`bar-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.8} />
              <stop offset="100%" stopColor={color} stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: '#E0E0E0' }}
            tickLine={false}
          />
          <YAxis 
            tickFormatter={(value) => `${value}`}
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: '#E0E0E0' }}
            tickLine={false}
          />
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            stroke="#E0E0E0" 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#FFF',
              border: '1px solid #E0E0E0',
              borderRadius: '6px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Bar 
            dataKey="value" 
            fill={`url(#bar-${color.replace('#', '')})`}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
