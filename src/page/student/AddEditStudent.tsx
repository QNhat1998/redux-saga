import { useEffect, useState } from "react";
import { TextField, MenuItem, CircularProgress, FormHelperText } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { cityActions } from "@/store/slice/citySlice";
import { studentActions } from "@/store/slice/studentSlice";
import studentServices from "@/services/student.services";
import type { IStudent } from "@/types";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Vui lòng nhập họ tên.")
    .test("two-words", "Ít nhất phải có 2 từ.", (value) => {
      if (!value) return false;
      return value.trim().split(/\s+/).length >= 2;
    }),
  age: yup
    .number()
    .positive("Tuổi phải là số dương.")
    .integer()
    .min(18, "Tối thiểu 18 tuổi.")
    .max(60, "Tối đa 60 tuổi.")
    .typeError("Vui lòng nhập số tuổi hợp lệ.")
    .required(),
  mark: yup
    .number()
    .min(0, "Điểm thấp nhất là 0.")
    .max(10, "Điểm cao nhất là 10.")
    .typeError("Vui lòng nhập điểm số hợp lệ.")
    .required(),
  gender: yup.string().oneOf(["male", "female"]).required("Vui lòng chọn giới tính."),
  city: yup.string().required("Vui lòng chọn thành phố."),
});

export default function AddEditStudent() {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isEdit = Boolean(studentId);

  const [loading, setLoading] = useState(false);
  const { list: cityList } = useAppSelector((state) => state.city);
  const isSaving = useAppSelector((state) => state.student.loading);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IStudent>({
    defaultValues: {
      name: "",
      age: 18,
      mark: 0,
      gender: "male",
      city: "",
    },
    resolver: yupResolver(schema) as any,
  });

  useEffect(() => {
    dispatch(cityActions.fetchCityList());
  }, [dispatch]);

  useEffect(() => {
    if (!studentId) return;
    (async () => {
      try {
        setLoading(true);
        const data = await studentServices.getById(studentId);
        reset(data);
      } catch (error) {
        console.error("Failed to fetch student details", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [studentId, reset]);

  const handleFormSubmit = (data: IStudent) => {
    if (isEdit) {
      dispatch(studentActions.updateStudent(data));
    } else {
      dispatch(studentActions.addStudent(data));
    }
    // Chờ hiệu ứng toast và saga xử lý, rồi quay lại list
    setTimeout(() => navigate("/admin/students"), 1500);
  };

  return (
    <div className="p-6 min-h-screen bg-ivory/10 font-sans">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/admin/students"
            className="w-10 h-10 flex items-center justify-center bg-white border border-border-cream rounded-xl text-near-black hover:bg-ivory transition-all shadow-sm"
          >
            <ArrowBack fontSize="small" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-near-black uppercase tracking-tight leading-none">
              {isEdit ? "Cập nhật hồ sơ" : "Ghi danh mới"}
            </h1>
            <p className="text-[10px] font-bold text-stone-gray uppercase tracking-[0.2em] mt-1">
              {isEdit ? `Mã học viên: ${studentId}` : "Nhập liệu thông tin sinh viên"}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-[24px] border border-border-cream shadow-sm relative overflow-hidden">
          {(loading || isSaving) && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-20 flex flex-col items-center justify-center">
              <CircularProgress size={30} sx={{ color: "var(--color-terracotta)" }} />
              <span className="text-[10px] font-black text-stone-gray uppercase mt-3 tracking-widest">
                {isSaving ? "Đang xử lý..." : "Đang tải..."}
              </span>
            </div>
          )}

          <div className="p-8 md:p-10">
            <form className="space-y-6" onSubmit={handleSubmit(handleFormSubmit)}>
              <section className="flex flex-col gap-4">
                <h3 className="text-[11px] font-black text-terracotta uppercase tracking-widest border-b border-border-cream pb-2">
                  1. Thông tin cá nhân
                </h3>
                
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      variant="outlined"
                      label="Họ và tên"
                      placeholder="Nguyễn Văn A..."
                      error={!!errors.name}
                      helperText={errors.name?.message}
                      sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", fontWeight: 700 } }}
                    />
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        fullWidth
                        variant="outlined"
                        label="Giới tính"
                        error={!!errors.gender}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", fontWeight: 700 } }}
                      >
                        <MenuItem value="male">Nam</MenuItem>
                        <MenuItem value="female">Nữ</MenuItem>
                      </TextField>
                    )}
                  />

                  <Controller
                    name="age"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="outlined"
                        label="Tuổi"
                        type="number"
                        error={!!errors.age}
                        helperText={errors.age?.message}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", fontWeight: 700 } }}
                      />
                    )}
                  />
                </div>
              </section>

              <section className="flex flex-col gap-4">
                <h3 className="text-[11px] font-black text-terracotta uppercase tracking-widest border-b border-border-cream pb-2">
                  2. Kết quả & Khu vực
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="mark"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="outlined"
                        label="Điểm số"
                        type="number"
                        error={!!errors.mark}
                        helperText={errors.mark?.message}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", fontWeight: 800 } }}
                      />
                    )}
                  />
                  
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <div className="flex flex-col">
                        <TextField
                          {...field}
                          select
                          fullWidth
                          variant="outlined"
                          label="Thành phố"
                          error={!!errors.city}
                          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", fontWeight: 600 } }}
                        >
                          <MenuItem value="">-- Chọn thành phố --</MenuItem>
                          {cityList.map((city) => (
                            <MenuItem key={city.code} value={city.code}>{city.name}</MenuItem>
                          ))}
                        </TextField>
                        {errors.city && <FormHelperText error>{errors.city.message}</FormHelperText>}
                      </div>
                    )}
                  />
                </div>
              </section>

              <div className="pt-6 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 bg-near-black hover:bg-terracotta text-white font-black py-4 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
                >
                  {isEdit ? "Cập nhật hồ sơ" : "Lưu hồ sơ mới"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/admin/students")}
                  className="px-6 py-4 text-stone-gray font-bold text-xs uppercase hover:text-near-black transition-colors"
                >
                  Hủy bỏ
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
