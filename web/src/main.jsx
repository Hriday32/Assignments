

import React, { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "@material-tailwind/react";
import { MaterialTailwindControllerProvider } from "@/context";
import "../public/css/tailwind.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ErrorBoundary from "./pages/ErrorBoundry/ErrorBoundary";
import { ToastContainer } from "react-toastify";
import { FrontendRoutes } from "./routes/Frontend";
import { useAuth } from "./hook/useAuth";

const SignIn = lazy(() =>
  import("./pages/auth/sign-in").then((module) => ({ default: module.SignIn }))
);

const SignUp = lazy(() =>
  import("./pages/auth/sign-up").then((module) => ({ default: module.SignUp }))
);

const ProtectedRoute = ({ children }) => {
  const { data: authData, isLoading } = useAuth();

  if (isLoading) return null;

  if (!authData) {
    return <Navigate to={FrontendRoutes.LOGIN} replace />;
  }

  return children;
};

const AuthRoute = ({ children }) => {
  const { data: authData, isLoading } = useAuth();

  if (isLoading) return null;

  if (authData) {
    return <Navigate to={FrontendRoutes.HOME} replace />;
  }

  return children;
};

// ── App bootstrap ─────────────────────────────────────────────────────────────
const queryClient = new QueryClient();
const rootElement = document.getElementById("root");

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <ToastContainer
        position="top-right"
        autoClose={500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        draggable
        pauseOnHover={false}
        toastClassName="font-semibold"
        theme="colored"
        className="z-[999999999999999999]"
      />

      <BrowserRouter>
        <ThemeProvider>
          <MaterialTailwindControllerProvider>
            <QueryClientProvider client={queryClient}>
              <Suspense
                fallback={
                  <div className="flex h-screen items-center justify-center text-lg">
                    Loading…
                  </div>
                }
              >
                <Routes>
                  <Route
                    path="/"
                    element={<Navigate to={FrontendRoutes.LOGIN} replace />}
                  />

                  <Route
                    path={FrontendRoutes.LOGIN}
                    element={
                      <AuthRoute>
                        <SignIn />
                       </AuthRoute>
                    }
                  />
                  <Route
                    path={FrontendRoutes.SIGNUP}
                    element={
                      <AuthRoute>
                        <SignUp />
                       </AuthRoute>
                    }
                  />
                  <Route
                    path="/*"
                    element={
                        <App />
                    }
                  />
                </Routes>
              </Suspense>
            </QueryClientProvider>
          </MaterialTailwindControllerProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
