import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { FaQrcode, FaEye, FaEyeSlash } from "react-icons/fa";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const login = async () => {

        try {

            setLoading(true);

            const response = await api.post("/login", {
                email,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    response.data.user
                )
            );

            const role =
                response.data.user.role;

            if (role === "admin") {
                navigate("/dashboard");
            }
            else if (role === "cashier") {
                navigate("/cashier");
            }
            else {
                navigate("/");
            }

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="container-fluid"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#0f172a,#1e293b,#334155)"
            }}
        >

            <div className="row min-vh-100">

                {/* LEFT SIDE */}

                <div
                    className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
                >

                    <FaQrcode
                        size={90}
                        className="mb-4"
                    />

                    <h3
                        className="fw-bold text-center"
                    >
                        QR Payment Platform
                    </h3>

                    <p
                        className="text-center mt-3 fs-5"
                        style={{
                            maxWidth: "500px",
                            opacity: 0.9
                        }}
                    >
                        Secure QR Based Payment
                        Management System for
                        Restaurants, Branches,
                        Cashiers and Customers.
                    </p>

                </div>

                {/* RIGHT SIDE */}

                <div
                    className="col-lg-6 d-flex justify-content-center align-items-center p-4"
                >

                    <div
                        className="card border-0 shadow-lg"
                        style={{
                            width: "100%",
                            maxWidth: "500px",
                            borderRadius: "20px"
                        }}
                    >

                        <div className="card-body p-5">

                            <div className="text-center mb-4">

                                <h3 className="fw-bold">
                                    Welcome Back
                                </h3>

                                <p className="text-muted">
                                    Login to continue
                                </p>

                            </div>

                            <div className="mb-4">

                                <label
                                    className="form-label fw-semibold"
                                >
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    placeholder="Enter Your Email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                            <div className="mb-4">

                                <label
                                    className="form-label fw-semibold"
                                >
                                    Password
                                </label>

                                <div
                                    className="input-group"
                                >

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        className="form-control form-control-lg"
                                        placeholder="Enter Your Password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >

                                        {
                                            showPassword
                                                ? <FaEyeSlash />
                                                : <FaEye />
                                        }

                                    </button>

                                </div>

                            </div>

                            <button
                                className="btn btn-primary btn-lg w-100"
                                onClick={login}
                                disabled={loading}
                            >

                                {
                                    loading
                                        ? "Signing In..."
                                        : "Sign In"
                                }

                            </button>

                            <div
                                className="text-center mt-4"
                            >

                                <small
                                    className="text-muted"
                                >
                                    QR Payment Platform
                                    © 2026
                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default LoginPage;