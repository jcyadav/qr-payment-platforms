import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import CashierPage from "./pages/cashier/CashierPage";
import PayPage from "./pages/customer/PayPage";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Dashboard />} />

                <Route path="/cashier" element={<CashierPage />} />

                <Route path="/pay/:sessionId" element={<PayPage />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;