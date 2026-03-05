import { useTranslation } from 'react-i18next';
import { StatCard, Card } from '../components/ui';
import { Target, Swords, Trophy, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', winrate: 52 },
  { name: 'Tue', winrate: 51 },
  { name: 'Wed', winrate: 54 },
  { name: 'Thu', winrate: 53 },
  { name: 'Fri', winrate: 56 },
  { name: 'Sat', winrate: 58 },
  { name: 'Sun', winrate: 55 },
];

export default function Dashboard() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white tracking-tight">{t('welcome')}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title={t('winrate')}
          value="55.2%"
          trend={{ value: 2.5, isPositive: true }}
          subtitle="Last 20 matches"
          icon={<Target className="w-6 h-6 text-[#c8aa6e]" />}
        />
        <StatCard
          title={t('kda')}
          value="3.24"
          trend={{ value: 0.15, isPositive: true }}
          subtitle="Avg per match"
          icon={<Swords className="w-6 h-6 text-[#0ac8b9]" />}
        />
        <StatCard
          title={t('matches')}
          value="142"
          subtitle="This season"
          icon={<Activity className="w-6 h-6 text-blue-500" />}
        />
        <StatCard
          title="Current Rank"
          value="Diamond IV"
          subtitle="Top 3.2%"
          icon={<Trophy className="w-6 h-6 text-purple-500" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="Performance Over Time">
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#3c3c41" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e2328', border: '1px solid #3c3c41', borderRadius: '8px' }}
                  itemStyle={{ color: '#c8aa6e' }}
                />
                <Line
                  type="monotone"
                  dataKey="winrate"
                  stroke="#c8aa6e"
                  strokeWidth={3}
                  dot={{ fill: '#c8aa6e', strokeWidth: 2 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Recent Matches">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#0a1428] border border-[#3c3c41]">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-10 rounded-full ${i % 2 === 0 ? 'bg-red-500' : 'bg-blue-500'}`} />
                  <div>
                    <p className="font-medium text-white">Ranked Solo</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${i % 2 === 0 ? 'text-red-500' : 'text-blue-500'}`}>
                    {i % 2 === 0 ? 'DEFEAT' : 'VICTORY'}
                  </p>
                  <p className="text-sm text-gray-400">12 / 4 / 8</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
