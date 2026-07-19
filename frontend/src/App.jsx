import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/dashboard/Dashboard";
import CashierPage from "./pages/cashier/CashierPage";
import PayPage from "./pages/customer/PayPage";
import TransactionPage from "./pages/transaction/TransactionPage";
import RestaurantPage from "./pages/admin/RestaurantPage";
import BranchPage from "./pages/admin/BranchPage";
import ReportPage from "./pages/report/ReportPage";
import LoginPage from "./pages/auth/LoginPage";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<LoginPage />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute role="admin">
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/restaurants"
                    element={
                        <ProtectedRoute role="admin">
                            <RestaurantPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/branches"
                    element={
                        <ProtectedRoute role="admin">
                            <BranchPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/reports"
                    element={
                        <ProtectedRoute role="admin">
                            <ReportPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cashier"
                    element={
                        <ProtectedRoute role="cashier">
                            <CashierPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/pay/:sessionId"
                    element={<PayPage />}
                />

                <Route
                    path="/transaction/:sessionId"
                    element={<TransactionPage />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;