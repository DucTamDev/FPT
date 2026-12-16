import { useState } from 'react';
import sportzoneJson from '../../data/premier-league/sportzone.json';
import type { SportzoneData } from '../../types/landing';
import { formatMatchTime } from '../../utils/format';
import { Tabs } from '../common/Tabs';

const sportzone = sportzoneJson as SportzoneData;

export function SportzoneSection({ onBookMatch }: { onBookMatch: () => void }) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'standings'>('upcoming');
  const [upcomingRoundIdx, setUpcomingRoundIdx] = useState(0);
  const [pastRoundIdx, setPastRoundIdx] = useState(
    Math.max(0, sportzone.past.rounds.length - 1),
  );

  const upcomingRound = sportzone.upcoming.rounds[upcomingRoundIdx] ?? sportzone.upcoming.rounds[0];
  const pastRound = sportzone.past.rounds[pastRoundIdx] ?? sportzone.past.rounds[0];

  return (
    <section id="sportzone" className="mx-auto max-w-[1440px] px-4 py-10 md:px-8">
      <div className="rounded-3xl border border-white/15 bg-[#191E67]/70 p-5 text-white shadow-2xl backdrop-blur-md md:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#00FF85]/15 px-3 py-1 text-xs font-bold text-[#00FF85]">
              Premier League 2026–27
            </span>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              Xem trực tiếp Ngoại Hạng Anh tuần này
            </h2>
          </div>

          <Tabs
            variant="epl"
            activeId={activeTab}
            onChange={(id) => setActiveTab(id as 'upcoming' | 'past' | 'standings')}
            options={[
              { id: 'upcoming', label: 'Lịch thi đấu' },
              { id: 'past', label: 'Kết quả' },
              { id: 'standings', label: 'Bảng xếp hạng' },
            ]}
          />
        </div>

        {/* Lịch thi đấu */}
        {activeTab === 'upcoming' && upcomingRound && (
          <div className="mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {sportzone.upcoming.rounds.map((r, i) => (
                  <button
                    key={r.index}
                    type="button"
                    onClick={() => setUpcomingRoundIdx(i)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      i === upcomingRoundIdx
                        ? 'bg-[#FFF370] text-[#170F07]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onBookMatch}
                className="rounded-xl bg-gradient-to-r from-[#FF4F1A] to-[#F68300] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white shadow transition hover:brightness-110 md:text-sm"
              >
                Đăng ký xem trận
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {upcomingRound.matches.map((m) => {
                const { date, time } = formatMatchTime(m.scheduledAt);
                return (
                  <div
                    key={m.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#320338]/75 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between text-[11px] text-[#D1D1D1]">
                      <span>{date}</span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-bold text-[#03F2FD]">
                        {time || m.timeLabel}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <img src={m.homeTeam.logo} alt={m.homeTeam.name} className="h-6 w-6 shrink-0 object-contain" />
                          <span className="truncate text-sm font-semibold">{m.homeTeam.name}</span>
                        </div>
                        <span className="text-xs font-bold text-white/50">{m.homeTeam.shortCode}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <img src={m.awayTeam.logo} alt={m.awayTeam.name} className="h-6 w-6 shrink-0 object-contain" />
                          <span className="truncate text-sm font-semibold">{m.awayTeam.name}</span>
                        </div>
                        <span className="text-xs font-bold text-white/50">{m.awayTeam.shortCode}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Kết quả */}
        {activeTab === 'past' && pastRound && (
          <div className="mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {sportzone.past.rounds.map((r, i) => (
                  <button
                    key={r.index}
                    type="button"
                    onClick={() => setPastRoundIdx(i)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      i === pastRoundIdx
                        ? 'bg-[#FFF370] text-[#170F07]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#D1D1D1]">Kết quả cập nhật theo vòng đấu</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {pastRound.matches.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-white/15 bg-[#320338]/75 p-4"
                >
                  <div className="mb-2 text-[11px] font-semibold text-[#00FF85]">{m.timeLabel}</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={m.homeTeam.logo} alt={m.homeTeam.name} className="h-6 w-6 shrink-0 object-contain" />
                        <span className="truncate text-sm font-semibold">{m.homeTeam.name}</span>
                      </div>
                      <span className="text-base font-extrabold text-[#FFF370]">
                        {m.scoreFinal ? m.scoreFinal[0] : '-'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={m.awayTeam.logo} alt={m.awayTeam.name} className="h-6 w-6 shrink-0 object-contain" />
                        <span className="truncate text-sm font-semibold">{m.awayTeam.name}</span>
                      </div>
                      <span className="text-base font-extrabold text-[#FFF370]">
                        {m.scoreFinal ? m.scoreFinal[1] : '-'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bảng xếp hạng */}
        {activeTab === 'standings' && (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs md:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-[#D1D1D1]">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 pr-4">Câu lạc bộ</th>
                  <th className="py-2.5 px-2 text-center">Trận</th>
                  <th className="py-2.5 px-2 text-center">T</th>
                  <th className="py-2.5 px-2 text-center">H</th>
                  <th className="py-2.5 px-2 text-center">B</th>
                  <th className="py-2.5 px-2 text-center">HS</th>
                  <th className="py-2.5 px-2 text-center font-bold text-[#FFF370]">Điểm</th>
                  <th className="py-2.5 pl-3 text-right">Phong độ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {sportzone.standings.map((row) => (
                  <tr key={row.teamName} className="hover:bg-white/5">
                    <td className="py-2.5 pr-3 font-bold">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                          row.rank <= 4
                            ? 'bg-[#00FF85]/20 text-[#00FF85]'
                            : row.rank >= 18
                              ? 'bg-red-500/20 text-red-300'
                              : 'text-white/80'
                        }`}
                      >
                        {row.rank}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={row.teamLogo}
                          alt={row.teamName}
                          className="h-6 w-6 shrink-0 object-contain"
                          loading="lazy"
                        />
                        <span className="font-semibold text-white">{row.teamName}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center">{row.played}</td>
                    <td className="py-2.5 px-2 text-center">{row.wins}</td>
                    <td className="py-2.5 px-2 text-center">{row.draws}</td>
                    <td className="py-2.5 px-2 text-center">{row.losses}</td>
                    <td className="py-2.5 px-2 text-center">
                      {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                    </td>
                    <td className="py-2.5 px-2 text-center font-extrabold text-[#FFF370]">
                      {row.points}
                    </td>
                    <td className="py-2.5 pl-3">
                      <div className="flex justify-end gap-1">
                        {row.recentResults.slice(-5).map((res, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold ${
                              res === 'W'
                                ? 'bg-emerald-500 text-white'
                                : res === 'D'
                                  ? 'bg-amber-400 text-[#170F07]'
                                  : 'bg-rose-500 text-white'
                            }`}
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
