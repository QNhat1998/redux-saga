import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { dashboardActions } from "@/store/slice/dashboardSlice";
import { LinearProgress } from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  People,
  Star,
  Warning,
  LocationOn,
} from "@mui/icons-material";

const StatisticCard = ({ icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-border-cream hover:shadow-md transition-shadow flex items-center gap-4">
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
      style={{ backgroundColor: `${color}15`, color: color }}
    >
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-bold tracking-wider uppercase text-stone-gray leading-none mb-1">
        {label}
      </p>
      <p className="text-2xl font-black text-near-black">
        {value.toLocaleString()}
      </p>
    </div>
  </div>
);

const RankingTable = ({
  title,
  data,
  type,
}: {
  title: string;
  data: any[];
  type: "high" | "low";
}) => (
  <div className="bg-white rounded-2xl border border-border-cream overflow-hidden shadow-sm flex flex-col h-full">
    <div className="p-4 px-5 flex items-center justify-between bg-ivory border-b border-border-cream">
      <h3 className="text-[11px] font-black uppercase text-olive-gray tracking-wider">
        {title}
      </h3>
      {type === "high" ? (
        <TrendingUp className="text-emerald-600" fontSize="small" />
      ) : (
        <TrendingDown className="text-red-600" fontSize="small" />
      )}
    </div>
    <div className="p-2">
      <table className="w-full text-left">
        <tbody>
          {data.slice(0, 5).map((student, idx) => (
            <tr
              key={student.id}
              className="hover:bg-slate-50 transitions group"
            >
              <td className="py-2.5 px-3 text-xs font-bold text-slate-400 w-8">
                {idx + 1}
              </td>
              <td className="py-2.5 text-sm font-semibold text-slate-700">
                {student.name}
              </td>
              <td className="py-2.5 px-3 text-right">
                <span
                  className={`font-black text-xs px-2 py-0.5 rounded-full ${
                    student.mark >= 8
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      : student.mark <= 5
                        ? "bg-red-50 text-red-600 border border-red-100"
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}
                >
                  {student.mark}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const Admin = () => {
  const dispatch = useAppDispatch();
  const {
    loading,
    statistics,
    highestStudentList,
    lowestStudentList,
    rankingByCityList,
  } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(dashboardActions.fetchData());
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-6 bg-[#fcfcf9] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-cream pb-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-near-black uppercase">
            Quản Trị Hệ Thống
          </h1>
          <p className="text-xs text-stone-gray font-medium">
            Cập nhật dữ liệu học thuật mới nhất
          </p>
        </div>
        {loading && (
          <div className="w-32">
            <LinearProgress className="h-1 rounded-full" />
          </div>
        )}
      </div>

      {/* 1. Thống kê tổng quan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticCard
          icon={<People />}
          label="Học sinh nam"
          value={statistics.maleCount}
          color="#4a90e2"
        />
        <StatisticCard
          icon={<People />}
          label="Học sinh nữ"
          value={statistics.femaleCount}
          color="#e91e63"
        />
        <StatisticCard
          icon={<Star />}
          label="Học sinh giỏi"
          value={statistics.highMarkCount}
          color="#ff9800"
        />
        <StatisticCard
          icon={<Warning />}
          label="Cần chú ý"
          value={statistics.lowMarkCount}
          color="#f44336"
        />
      </div>

      {/* 2. Top Rankings (Hàng ngang) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RankingTable
          title="Top 5 xuất sắc"
          data={highestStudentList}
          type="high"
        />
        <RankingTable
          title="Top 5 điểm thấp"
          data={lowestStudentList}
          type="low"
        />
      </div>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <LocationOn className="text-stone-gray" fontSize="small" />
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-near-black">
            Phân bổ khu vực
          </h2>
        </div>

        <div className="flex flex-wrap gap-4">
          {rankingByCityList.map((city) => (
            <div
              key={city.cityId}
              className="flex-1 min-w-[220px] bg-white p-4 rounded-xl border border-border-cream hover:border-terracotta transition-colors group shadow-sm"
            >
              <div className="flex justify-between items-center mb-3 border-b border-slate-50 pb-2">
                <span className="text-[10px] font-black text-terracotta">
                  VÙNG: {city.cityId}
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  {city.rankingList.length} HS
                </span>
              </div>
              <div className="space-y-2">
                {city.rankingList.slice(0, 3).map((student, idx) => (
                  <div
                    key={student.id}
                    className="flex justify-between items-center text-[13px]"
                  >
                    <span className="text-slate-600 truncate mr-2">
                      {idx + 1}. {student.name}
                    </span>
                    <span
                      className={`font-black text-[11px] ${
                        student.mark >= 8
                          ? "text-emerald-600"
                          : student.mark <= 5
                            ? "text-red-600"
                            : "text-amber-500"
                      }`}
                    >
                      {student.mark}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Admin;
