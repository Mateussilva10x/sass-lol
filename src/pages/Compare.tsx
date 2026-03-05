import { useTranslation } from 'react-i18next';
import { Card } from '../components/ui';
import { Search, Users, Swords, Crosshair, Map } from 'lucide-react';

const mockFriends = [
  { id: 1, name: 'FakerFan99', rank: 'Challenger', winrate: 62.5, kda: 4.2, matches: 342 },
  { id: 2, name: 'YasuoMain_GG', rank: 'Diamond I', winrate: 54.2, kda: 2.8, matches: 215 },
  { id: 3, name: 'SupportGap', rank: 'Platinum III', winrate: 51.0, kda: 3.5, matches: 180 },
];

export default function Compare() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-white tracking-tight">{t('compare')}</h1>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search summoner..."
            className="w-full bg-[#1e2328] border border-[#3c3c41] rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#c8aa6e] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Your Stats Summary */}
        <Card title="Your Stats Summary">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Swords className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Kills</p>
                  <p className="text-xl font-bold text-white">1,245</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Crosshair className="text-red-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Deaths</p>
                  <p className="text-xl font-bold text-white">842</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Users className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Assists</p>
                  <p className="text-xl font-bold text-white">2,104</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Map className="text-purple-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Vision Score Avg</p>
                  <p className="text-xl font-bold text-white">32.4</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Friends Comparison */}
        <Card title={t('friends')} className="row-span-2">
          <div className="space-y-4 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-[#3c3c41]">
                  <th className="pb-3 font-semibold text-gray-400">Summoner</th>
                  <th className="pb-3 font-semibold text-gray-400">Rank</th>
                  <th className="pb-3 font-semibold text-gray-400">Winrate</th>
                  <th className="pb-3 font-semibold text-gray-400">KDA</th>
                  <th className="pb-3 font-semibold text-gray-400">Matches</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2328]">
                {/* User row */}
                <tr className="bg-[#1e2328]/30">
                  <td className="py-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c8aa6e]"></span>
                    You
                  </td>
                  <td className="py-4 font-medium text-white">Diamond IV</td>
                  <td className="py-4 font-bold text-green-400">55.2%</td>
                  <td className="py-4 font-medium text-white">3.24</td>
                  <td className="py-4 font-medium text-white">142</td>
                </tr>
                {mockFriends.map((friend) => (
                  <tr key={friend.id} className="hover:bg-[#1e2328]/50 transition-colors">
                    <td className="py-4 font-medium text-white">{friend.name}</td>
                    <td className="py-4 text-gray-300">{friend.rank}</td>
                    <td className={`py-4 font-medium ${friend.winrate > 50 ? 'text-green-400' : 'text-red-400'}`}>
                      {friend.winrate}%
                    </td>
                    <td className="py-4 text-gray-300">{friend.kda}</td>
                    <td className="py-4 text-gray-300">{friend.matches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
