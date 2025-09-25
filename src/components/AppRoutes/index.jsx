import { HashRouter, Route, Routes } from "react-router-dom";

import AdminLayout from "../../layouts/AdminLayout";
import DefaultLayout from "../../layouts/DefaultLayout";
import Login from "../LoginForm/Login";
import Register from "../LoginForm/Register";
import Admin from "../../pages/Admin";
import Home from "../../pages/Home";

function AppRoutes() {
    return (
        <HashRouter>
            <Routes>
                {/* Default Layout */}
                <Route element={<DefaultLayout />}>
                    <Route index element={<Home />} />
                </Route>

                {/* Admin Layout */}
                <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<Admin />} />
                </Route>

                {/* No Layout */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </HashRouter>
    );
}

export default AppRoutes;
