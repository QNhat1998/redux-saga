import { Routes, Route } from "react-router-dom";
import NotFound from "./page/NotFound";
import Login from "./page/Login";
import Admin from "./page/Admin";
import AdminLayout from "./layout/Admin";
import { PrivateRoute } from "./components/PrivateRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Admin />} />
          <Route
            path="students"
            element={
              <div className="text-2xl font-display">
                Danh sách quản trị viên
              </div>
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
