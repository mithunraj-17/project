import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import FeedbackSubmit from "./pages/FeedbackSubmit";
import AdminDashboard from "./pages/AdminDashboard";
import FeedbackList from "./pages/FeedbackList";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/feedback/submit" element={<FeedbackSubmit />} />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/feedbacks"
        element={
          <PrivateRoute>
            <FeedbackList />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
