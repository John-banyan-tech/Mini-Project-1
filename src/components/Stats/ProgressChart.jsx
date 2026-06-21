import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { formatShort } from '../../utils/dates';

export default function ProgressChart({ data }) {
  const { dark } = useTheme();
  const textColor = dark ? '#94a3b8' : '#6b7280';

  const chartData = data.map((d) => ({
    ...d,
    label: formatShort(d.date),
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: textColor }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: textColor }}
          axisLine={false}
          tickLine={false}
          domain={[0, 100]}
          tickFormatter={(v) => `${v}%`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: dark ? '#1e293b' : '#fff',
            border: `1px solid ${dark ? '#334155' : '#e5e7eb'}`,
            borderRadius: 8,
            fontSize: 12,
            color: dark ? '#f1f5f9' : '#111827',
          }}
          formatter={(value) => [`${value}%`, 'Rate']}
        />
        <Bar dataKey="rate" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  );
}
