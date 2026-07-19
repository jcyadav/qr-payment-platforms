import { useEffect, useState } from "react";

function Dashboard() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        const userData =
            localStorage.getItem("user");

        if (userData) {

            setUser(
                JSON.parse(userData)
            );

        }

    }, []);

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h4>QR Payment Platform</h4>

                    <hr />

                    <div className="row">

                        {
                            !user && (

                                <div className="col-md-4 mb-3">

                                    <a
                                        href="/login"
                                        className="btn btn-secondary w-100"
                                    >
                                        Login
                                    </a>

                                </div>

                            )
                        }

                        {
                            user?.role === "admin" && (
                                <>

                                    <div className="col-md-4 mb-3">

                                        <a
                                            href="/restaurants"
                                            className="btn btn-success w-100"
                                        >
                                            Restaurant Management
                                        </a>

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <a
                                            href="/branches"
                                            className="btn btn-warning w-100"
                                        >
                                            Branch Management
                                        </a>

                                    </div>

                                    <div className="col-md-4 mb-3">

                                        <a
                                            href="/reports"
                                            className="btn btn-info w-100"
                                        >
                                            Reports
                                        </a>

                                    </div>

                                </>
                            )
                        }

                        {
                            user?.role === "cashier" && (

                                <div className="col-md-4 mb-3">

                                    <a
                                        href="/cashier"
                                        className="btn btn-primary w-100"
                                    >
                                        Cashier Panel
                                    </a>

                                </div>

                            )
                        }

                        {
                            user && (

                                <div className="col-md-4 mb-3">

                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={() => {

                                            localStorage.removeItem("token");
                                            localStorage.removeItem("user");

                                            window.location.href = "/";

                                        }}
                                    >
                                        Logout
                                    </button>

                                </div>

                            )
                        }

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;