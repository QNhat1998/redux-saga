import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-parchment">
      <div className="max-w-md">
        <h1 className="text-8xl font-display text-terracotta mb-4">404</h1>
        <h2 className="text-2xl font-display font-medium text-near-black mb-6">
          Không tìm thấy trang
        </h2>
        <p className="text-lg text-olive-gray font-body mb-10 leading-relaxed max-w-sm mx-auto">
          Có vẻ như trang này đã bị di chuyển hoặc không còn khả dụng trong hệ
          thống tri thức của chúng tôi.
        </p>
        <Link
          to="/"
          className="inline-block bg-terracotta text-ivory px-8 py-3 rounded-xl font-body font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm"
        >
          Quay lại trang chủ
        </Link>
      </div>

      <div className="mt-24 text-stone-gray text-sm font-display italic">
        "Knowledge is power, but lost pages are just 404s."
      </div>
    </div>
  );
};

export default NotFound;
