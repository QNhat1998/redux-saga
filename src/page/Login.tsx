import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { authActions } from "@/store/slice/authSlice";

const Login = () => {
  const dispatch = useAppDispatch();
  const logging = useAppSelector((state) => state.auth.logging);

  const handleLogin = () => {
    dispatch(
      authActions.login({
        username: "",
        password: "",
      }),
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-parchment font-body">
      <div className="max-w-md w-full p-10 bg-white rounded-3xl shadow-whisper border border-border-cream">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-display text-near-black mb-2">
            Students Admin
          </h1>
          <p className="text-olive-gray">Vui lòng đăng nhập để tiếp tục</p>
        </div>

        <div className="space-y-6">
          <button
            onClick={handleLogin}
            disabled={logging}
            className="w-full bg-terracotta text-ivory py-4 rounded-xl font-bold hover:bg-coral transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {logging && (
              <div className="w-5 h-5 border-2 border-ivory border-t-transparent rounded-full animate-spin" />
            )}
            {logging ? "Đang đăng nhập..." : "Đăng nhập với Admin"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
