import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'React', level: 95 },
  { name: 'Rails', level: 88 },
  { name: 'UI/UX', level: 90 },
  { name: 'Three.js', level: 75 },
];

export default function Chart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#ABDFF1" fontSize={12} />
        <Bar dataKey="level" fill="#EF6C33" radius={[4, 4, 0, 0]} />
        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#0C4A60', border: 'none', borderRadius: '8px' }} />
      </BarChart>
    </ResponsiveContainer>
  );
}