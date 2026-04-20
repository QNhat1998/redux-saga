import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { cityActions } from "@/store/slice/citySlice";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
} from "@mui/material";
import { LocationCity } from "@mui/icons-material";

export default function CityList() {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((state) => state.city);

  useEffect(() => {
    dispatch(cityActions.fetchCityList());
  }, [dispatch]);

  return (
    <div className="p-6 flex flex-col gap-4 bg-ivory/10 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-near-black uppercase tracking-tight">
            Quản lý khu vực
          </h1>
          <p className="text-xs text-stone-gray font-bold">
            Danh sách các tỉnh thành đang quản lý
          </p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-xl border border-border-cream shadow-sm overflow-hidden flex flex-col max-w-2xl">
        {loading && (
          <LinearProgress
            sx={{
              height: 2,
              bgcolor: "transparent",
              "& .MuiLinearProgress-bar": {
                bgcolor: "var(--color-terracotta)",
              },
            }}
          />
        )}

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    bgcolor: "var(--color-ivory)",
                    color: "var(--color-olive-gray)",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    py: 1.5,
                  }}
                >
                  Mã vùng
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 900,
                    bgcolor: "var(--color-ivory)",
                    color: "var(--color-olive-gray)",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    py: 1.5,
                  }}
                >
                  Tên Tỉnh / Thành phố
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {list?.map((city) => (
                <TableRow
                  key={city.code}
                  hover
                  className="border-b border-border-cream last:border-0"
                >
                  <TableCell className="text-terracotta font-black text-xs uppercase tracking-wider">
                    {city.code}
                  </TableCell>
                  <TableCell className="font-bold text-near-black flex items-center gap-2">
                    <LocationCity fontSize="small" className="text-stone-gray" />
                    {city.name}
                  </TableCell>
                </TableRow>
              ))}
              {(!list || list.length === 0) && !loading && (
                <TableRow>
                  <TableCell colSpan={2} align="center" sx={{ py: 6, color: "var(--color-stone-gray)" }}>
                    Không tìm thấy dữ liệu khu vực.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}
