import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import QRCode from "react-qr-code";

function CashierPage() {

    const navigate = useNavigate();

    const [amount, setAmount] = useState("");
    const [reference, setReference] = useState("");

    const [paymentUrl, setPaymentUrl] = useState("");
    const [status, setStatus] = useState("");
    const [sessionId, setSessionId] = useState("");

    const generateQR = async () => {

        if (!amount) {

            alert("Please enter amount");
            return;

        }

        try {

            const response = await api.post(
                "/generate-payment",
                {
                    branch_id: 1,
                    amount,
                    reference
                }
            );

            setPaymentUrl(
                response.data.data.payment_url
            );

            setStatus(
                response.data.data.status
            );

            setSessionId(
                response.data.data.session_id
            );

        }
        catch (e) {

            console.log(e);

            alert(
                e.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    useEffect(() => {

        if (!sessionId) return;

        const interval = setInterval(async () => {

            try {

                const response =
                    await api.get(
                        "/transaction/" + sessionId
                    );

                setStatus(
                    response.data.status
                );

            }
            catch (e) {

                console.log(e);

            }

        }, 3000);

        return () => clearInterval(interval);

    }, [sessionId]);

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };

    const newTransaction = () => {

        setAmount("");
        setReference("");
        setPaymentUrl("");
        setStatus("");
        setSessionId("");

    };

    const copyLink = () => {

        navigator.clipboard.writeText(
            paymentUrl
        );

        alert("Payment URL Copied");

    };

    return (

        <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h4>💳 Cashier Dashboard</h4>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

            <div className="card shadow border-0">

                <div className="card-body p-4">

                    <h4>Generate Payment QR</h4>

                    <hr />

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Amount
                            </label>

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Enter Amount"
                                value={amount}
                                onChange={(e) =>
                                    setAmount(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <label className="fw-bold">
                                Reference
                            </label>

                            <input
                                className="form-control"
                                placeholder="Order / Invoice Ref"
                                value={reference}
                                onChange={(e) =>
                                    setReference(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>

                    <div className="d-flex gap-2">

                        <button
                            className="btn btn-success"
                            onClick={generateQR}
                        >
                            Generate QR
                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={newTransaction}
                        >
                            New Transaction
                        </button>

                    </div>

                </div>

            </div>

            {
                paymentUrl &&

                <div className="card shadow border-0 mt-4">

                    <div className="card-body text-center">

                        <h4>
                            Payment QR Generated
                        </h4>

                        <hr />

                        <QRCode
                            value={paymentUrl}
                            size={220}
                        />

                        <div className="mt-4">

                            <h5>

                                Status :

                                {
                                    status === "paid" ? (

                                        <span className="badge bg-success ms-2">
                                            PAID
                                        </span>

                                    ) : (

                                        <span className="badge bg-warning ms-2">
                                            PENDING
                                        </span>

                                    )
                                }

                            </h5>

                        </div>

                        <div className="mt-3">

                            <input
                                className="form-control"
                                value={paymentUrl}
                                readOnly
                            />

                        </div>

                        <div className="mt-3 d-flex justify-content-center gap-2">

                            <button
                                className="btn btn-primary"
                                onClick={copyLink}
                            >
                                Copy URL
                            </button>

                            <a
                                href={paymentUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-success"
                            >
                                Open Payment Page
                            </a>

                        </div>

                    </div>

                </div>
            }

        </div>

    );

}

export default CashierPage;