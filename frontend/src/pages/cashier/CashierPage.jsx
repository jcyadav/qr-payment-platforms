import { useState } from "react";
import api from "../../services/api";
import QRCode from "react-qr-code";

function CashierPage() {

    const [amount, setAmount] = useState("");
    const [reference, setReference] = useState("");

    const [paymentUrl, setPaymentUrl] = useState("");

    const [status, setStatus] = useState("");

    const generateQR = async () => {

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

        }
        catch (e) {

            console.log(e);

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h3>Cashier Panel</h3>

                    <hr />

                    <div className="mb-3">

                        <label>Amount</label>

                        <input
                            className="form-control"
                            value={amount}
                            onChange={(e) =>
                                setAmount(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-3">

                        <label>Reference</label>

                        <input
                            className="form-control"
                            value={reference}
                            onChange={(e) =>
                                setReference(e.target.value)
                            }
                        />

                    </div>

                    <button
                        className="btn btn-success"
                        onClick={generateQR}
                    >
                        Generate QR
                    </button>

                    {
                        paymentUrl &&

                        <div className="mt-5 text-center">

                            <QRCode value={paymentUrl} />

                            <br />
                            <br />

                            <div>

                                <strong>Status:</strong>

                                {" "}

                                {status}

                            </div>

                        </div>

                    }

                </div>

            </div>

        </div>

    );

}

export default CashierPage; 