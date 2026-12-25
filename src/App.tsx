import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import TestRunner from "./pages/TestRunner";
import TestCaseView from "./pages/TestCaseView";
import Learning1 from "./pages/Learning1";
import Learning2 from "./pages/Learning2";
import Learning3 from "./pages/Learning3";
import Learning4 from "./pages/Learning4";
import Learning5 from "./pages/Learning5";
import Learning6 from "./pages/Learning6";
import Learning7 from "./pages/Learning7";
import Learning8 from "./pages/Learning8";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/learning1" element={<Learning1 />} />
          <Route path="/learning2" element={<Learning2 />} />
          <Route path="/learning3" element={<Learning3 />} />
          <Route path="/learning4" element={<Learning4 />} />
          <Route path="/learning5" element={<Learning5 />} />
          <Route path="/learning6" element={<Learning6 />} />
          <Route path="/learning7" element={<Learning7 />} />
          <Route path="/learning8" element={<Learning8 />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetails />} />
            <Route path="test-cases/:id" element={<TestCaseView />} />
            <Route path="execute/:id" element={<TestRunner />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
