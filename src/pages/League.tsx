import { useTranslation } from 'react-i18next';
import { Card } from '../components/ui';
import { Trophy, ChevronUp, ChevronDown, Minus } from 'lucide-react';

const leaderboardData = [
  { id: 1, name: 'FakerFan99', points: 1250, change: 1, rank: 'Challenger', iconUrl: 'https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/1.png' },
  { id: 2, name: 'You', points: 1120, change: 2, rank: 'Diamond IV', iconUrl: 'https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/2.png' },
  { id: 3, name: 'YasuoMain_GG', points: 980, change: -1, rank: 'Diamond I', iconUrl: 'https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/3.png' },
  { id: 4, name: 'SupportGap', points: 850, change: 0, rank: 'Platinum III', iconUrl: 'https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/4.png' },
  { id: 5, name: 'JungleDiff', points: 720, change: -2, rank: 'Gold I', iconUrl: 'https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/5.png' },
];

export default function League() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t('league')}</h1>
          <p className="text-gray-400 mt-2">Season 14 - Split 1</p>
        </div>
        <div className="bg-[#1e2328] border border-[#3c3c41] rounded-lg p-4 flex flex-col items-center justify-center shadow-lg">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Your Rank</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-3xl font-bold text-[#c8aa6e]">#2</span>
            <span className="text-lg font-semibold text-gray-300 pb-1">/ 24</span>
          </div>
        </div>
      </div>

      <Card className="w-full overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#1e2328] border-b border-[#3c3c41]">
                <th className="p-4 font-semibold text-gray-400 w-16 text-center">{t('rank')}</th>
                <th className="p-4 font-semibold text-gray-400">{t('player')}</th>
                <th className="p-4 font-semibold text-gray-400">Current Rank</th>
                <th className="p-4 font-semibold text-gray-400 text-right">{t('points')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c3c41]/50">
              {leaderboardData.map((player, index) => {
                const isCurrentUser = player.name === 'You';
                return (
                  <tr 
                    key={player.id} 
                    className={`hover:bg-[#1e2328]/30 transition-colors ${
                      isCurrentUser ? 'bg-[#1e2328]/50 border-l-4 border-l-[#c8aa6e]' : ''
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex flex-col items-center justify-center">
                        <span className={`text-xl font-bold ${
                          index === 0 ? 'text-yellow-400' : 
                          index === 1 ? 'text-gray-300' : 
                          index === 2 ? 'text-amber-600' : 'text-gray-500'
                        }`}>
                          {index + 1}
                        </span>
                        {player.change > 0 && <ChevronUp className="w-4 h-4 text-green-500" />}
                        {player.change < 0 && <ChevronDown className="w-4 h-4 text-red-500" />}
                        {player.change === 0 && <Minus className="w-4 h-4 text-gray-500" />}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={player.iconUrl} 
                          alt={player.name} 
                          className="w-10 h-10 rounded-full border-2 border-[#3c3c41]"
                        />
                        <span className={`font-semibold ${isCurrentUser ? 'text-[#c8aa6e]' : 'text-white'}`}>
                          {player.name}
                        </span>
                        {index === 0 && <Trophy className="w-4 h-4 text-yellow-400 ml-2" />}
                      </div>
                    </td>
                    <td className="p-4 text-gray-300 font-medium">{player.rank}</td>
                    <td className="p-4 text-right">
                      <span className="text-xl font-bold text-white bg-[#1e2328] py-1 px-3 rounded-md border border-[#3c3c41]">
                        {player.points.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
