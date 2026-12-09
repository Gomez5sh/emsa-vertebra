import "./App.css";
import { Spin } from "antd";
import { CSSProperties, lazy, Suspense } from "react";
import { useContextState } from "./contexts/ContextProvider";
import { Navbar, Footer } from "./components/Index";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const LoginPage = lazy(() => import("./pages/Login"));
const HomePage = lazy(() => import("./pages/Home"));
const MeterPage = lazy(() => import("./pages/Meters"));
const TensionlackPage = lazy(() => import("./pages/Tensionlack"));

const loadingStyle: CSSProperties = {
  width: "100%",
  minHeight: "60vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

function App() {
  const { login } = useContextState();

  return (
    <BrowserRouter>
      {!login ? (
        <Suspense fallback={<Spin style={loadingStyle} />}>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      ) : (
        <div className="app-shell flex flex-col min-h-screen w-full">
          <header className="sticky top-0 navbar w-full">
            <Navbar />
          </header>

          <main className="flex-1 px-4 py-5 md:px-6 md:py-6 max-w-7xl w-full mx-auto">
            <Suspense fallback={<Spin style={loadingStyle} />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tension" element={<TensionlackPage />} />
                <Route path="/medidores" element={<MeterPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
