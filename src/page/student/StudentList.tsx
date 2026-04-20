import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { studentActions } from "@/store/slice/studentSlice";
import { cityActions } from "@/store/slice/citySlice";
import { useDebounce } from "@/hooks/useDebounce";
import {
  LinearProgress,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { Add, Edit, Delete, Search, FilterAltOff } from "@mui/icons-material";
import type { IStudent } from "@/types";

export default function StudentList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // States from Redux
  const { list, loading, filter, pagination } = useAppSelector(
    (state) => state.student,
  );
  const { list: cityList } = useAppSelector((state) => state.city);

  // Local states
  const [searchValue, setSearchValue] = useState<string>(
    (filter?.name_like as string) || "",
  );
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<IStudent | null>(null);

  const debouncedSearch = useDebounce(searchValue, 500);

  // Initialization
  useEffect(() => {
    dispatch(cityActions.fetchCityList());
  }, [dispatch]);

  useEffect(() => {
    if (filter) {
      dispatch(studentActions.fetchStudentList(filter));
    }
  }, [dispatch, filter]);

  // Handle Search Debounce
  useEffect(() => {
    dispatch(
      studentActions.setFilter({
        ...filter,
        _page: 1, // Reset to page 1 on search
        name_like: debouncedSearch || undefined,
      }),
    );
  }, [debouncedSearch]);

  // Derived City Map
  const cityMap = useMemo(() => {
    return cityList.reduce(
      (map, city) => {
        map[city.code] = city.name;
        return map;
      },
      {} as Record<string, string>,
    );
  }, [cityList]);

  // Handlers
  const handlePageChange = (_: any, page: number) => {
    dispatch(studentActions.setFilter({ ...filter, _page: page }));
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleCityChange = (e: SelectChangeEvent<unknown>) => {
    dispatch(
      studentActions.setFilter({
        ...filter,
        _page: 1,
        city: e.target.value || undefined,
      }),
    );
  };

  const handleClearFilters = () => {
    setSearchValue("");
    dispatch(
      studentActions.setFilter({
        _page: 1,
        _limit: 15,
      }),
    );
  };

  const handleSortChange = (e: SelectChangeEvent<unknown>) => {
    const value = e.target.value as string;
    if (!value) {
      dispatch(
        studentActions.setFilter({
          ...filter,
          _sort: undefined,
          _order: undefined,
        }),
      );
      return;
    }
    const [_sort, _order] = value.split(".");
    dispatch(
      studentActions.setFilter({ ...filter, _sort, _order: _order as any }),
    );
  };

  const handleDeleteClick = (student: IStudent) => {
    setSelectedStudent(student);
    setOpenDialog(true);
  };

  const handleRemoveConfirm = () => {
    if (selectedStudent?.id) {
      dispatch(studentActions.removeStudent(selectedStudent.id));
    }
    setOpenDialog(false);
  };

  return (
    <div className="p-6 flex flex-col gap-4 bg-ivory/10 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-near-black uppercase tracking-tight">
            Danh sách sinh viên
          </h1>
          <p className="text-xs text-stone-gray font-bold">
            Kết quả:{" "}
            <span className="text-terracotta">
              {pagination?._totalRows || 0}
            </span>{" "}
            học viên
          </p>
        </div>

        <Link
          to="add"
          className="flex items-center gap-2 px-4 py-2 bg-near-black hover:bg-terracotta text-white rounded-lg text-sm font-bold transition-all shadow-sm uppercase tracking-wider"
        >
          <Add fontSize="small" />
          Ghi danh mới
        </Link>
      </div>

      {/* Toolbar / Filters */}
      <div className="bg-white p-4 rounded-xl border border-border-cream shadow-sm flex flex-wrap items-end gap-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-gray"
            fontSize="small"
          />
          <input
            type="text"
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Tìm theo tên học sinh..."
            className="w-full pl-9 pr-4 py-2.5 bg-ivory/30 border border-border-cream rounded-xl text-sm focus:outline-none focus:border-terracotta font-medium"
          />
        </div>

        {/* City Filter */}
        <FormControl variant="outlined" size="small" sx={{ minWidth: 160 }}>
          <InputLabel
            sx={{
              fontWeight: 700,
              fontSize: "0.75rem",
              textTransform: "uppercase",
            }}
          >
            Thành phố
          </InputLabel>
          <Select
            label="Thành phố"
            value={filter?.city || ""}
            onChange={handleCityChange}
            sx={{ borderRadius: "10px", fontWeight: 700, fontSize: "0.85rem" }}
          >
            <MenuItem value="">
              <em>Tất cả</em>
            </MenuItem>
            {cityList.map((city) => (
              <MenuItem
                key={city.code}
                value={city.code}
                sx={{ fontWeight: 600 }}
              >
                {city.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Sort Filter */}
        <FormControl variant="outlined" size="small" sx={{ minWidth: 200 }}>
          <InputLabel
            sx={{
              fontWeight: 700,
              fontSize: "0.75rem",
              textTransform: "uppercase",
            }}
          >
            Sắp xếp
          </InputLabel>
          <Select
            label="Sắp xếp"
            value={filter?._sort ? `${filter._sort}.${filter._order}` : ""}
            onChange={handleSortChange}
            sx={{ borderRadius: "10px", fontWeight: 700, fontSize: "0.85rem" }}
          >
            <MenuItem value="">
              <em>Mặc định</em>
            </MenuItem>
            <MenuItem value="name.asc">Tên (A-Z)</MenuItem>
            <MenuItem value="name.desc">Tên (Z-A)</MenuItem>
            <MenuItem value="mark.desc">Điểm cao nhất</MenuItem>
            <MenuItem value="mark.asc">Điểm thấp nhất</MenuItem>
          </Select>
        </FormControl>

        <Button
          onClick={handleClearFilters}
          startIcon={<FilterAltOff />}
          sx={{
            height: 40,
            borderRadius: "10px",
            color: "var(--color-stone-gray)",
            fontWeight: 700,
            textTransform: "none",
          }}
        >
          Xóa lọc
        </Button>
      </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-xl border border-border-cream shadow-sm overflow-hidden flex flex-col">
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

        <TableContainer sx={{ maxHeight: "calc(100vh - 380px)" }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                {[
                  "ID",
                  "Họ và tên",
                  "Giới tính",
                  "Điểm số",
                  "Thành phố",
                  "Thao tác",
                ].map((head, i) => (
                  <TableCell
                    key={i}
                    align={head === "Thao tác" ? "right" : "left"}
                    sx={{
                      fontWeight: 900,
                      bgcolor: "var(--color-ivory)",
                      color: "var(--color-olive-gray)",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      py: 1.5,
                      borderBottom: "1px solid var(--color-border-cream)",
                    }}
                  >
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {list?.map((student) => (
                <TableRow
                  key={student.id}
                  hover
                  className="border-b border-border-cream last:border-0"
                >
                  <TableCell className="text-stone-gray font-bold text-xs">
                    #{student.id?.toString().slice(-4)}
                  </TableCell>
                  <TableCell className="font-bold text-near-black">
                    {student.name}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        student.gender === "male"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-pink-50 text-pink-600"
                      }`}
                    >
                      {student.gender === "male" ? "Nam" : "Nữ"}
                    </span>
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell className="text-olive-gray font-bold text-xs uppercase">
                    {cityMap[student.city] || student.city}
                  </TableCell>
                  <TableCell align="right">
                    <div className="flex justify-end gap-1">
                      <IconButton
                        size="small"
                        onClick={() => navigate(`${student.id}`)}
                        sx={{
                          color: "var(--color-terracotta)",
                          bgcolor: "var(--color-ivory)",
                          borderRadius: "8px",
                        }}
                      >
                        <Edit fontSize="inherit" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteClick(student)}
                        sx={{
                          color: "#ef4444",
                          bgcolor: "#fee2e2",
                          borderRadius: "8px",
                        }}
                      >
                        <Delete fontSize="inherit" />
                      </IconButton>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer */}
        <div className="p-3 bg-ivory border-t border-border-cream flex items-center justify-between">
          <p className="text-[10px] font-black text-stone-gray uppercase">
            Trang {pagination?._page} /{" "}
            {Math.ceil(
              (pagination?._totalRows || 0) / (pagination?._limit || 15),
            )}
          </p>

          <Pagination
            count={Math.ceil(
              (pagination?._totalRows || 0) / (pagination?._limit || 15),
            )}
            page={pagination?._page}
            onChange={handlePageChange}
            color="primary"
            size="small"
            shape="rounded"
            sx={{
              "& .MuiPaginationItem-root": {
                fontWeight: 800,
                bgcolor: "white",
                border: "1px solid var(--color-border-cream)",
                "&.Mui-selected": {
                  bgcolor: "var(--color-terracotta) !important",
                  color: "white",
                },
              },
            }}
          />
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        slotProps={{
          paper: {
            sx: { borderRadius: "20px", p: 1 },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 900,
            textTransform: "uppercase",
            fontSize: "1.1rem",
          }}
        >
          Xác nhận xóa
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            sx={{ fontWeight: 600, color: "var(--color-near-black)" }}
          >
            Bạn có chắc chắn muốn xóa sinh viên{" "}
            <span className="text-terracotta font-black">
              {selectedStudent?.name}
            </span>
            ? Hành động này không thể hoàn tác.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ color: "var(--color-stone-gray)", fontWeight: 700 }}
          >
            Hủy bỏ
          </Button>
          <Button
            onClick={handleRemoveConfirm}
            variant="contained"
            autoFocus
            sx={{
              bgcolor: "#ef4444",
              "&:hover": { bgcolor: "#dc2626" },
              borderRadius: "10px",
              fontWeight: 800,
              px: 3,
            }}
          >
            XÁC NHẬN XÓA
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
