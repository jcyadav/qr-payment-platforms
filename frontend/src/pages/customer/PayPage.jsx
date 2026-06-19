import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

function PayPage() {

    const { sessionId } = useParams();

    const [payment, setPayment] = useState(null);

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        const response =
            await api.get(
                "/pay/" + sessionId
            );

        setPayment(response.data);

    };

    const payNow = async () => {

        await api.post(
            "/pay-success/" + sessionId
        );

        alert("Payment Successful");

    };

    if (!payment)
        return <h3>Loading...</h3>;

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2>
                        {payment.restaurant}
                    </h2>

                    <hr />

                    <h4>
                        Branch :
                        {payment.branch}
                    </h4>

                    <h3>
                        ₹
                        {payment.amount}
                    </h3>

                    <p>
                        Ref :
                        {payment.reference}
                    </p>

                    <button
                        className="btn btn-success"
                        onClick={payNow}
                    >
                        Pay Now
                    </button>

                </div>

            </div>

        </div>

    );

}

export default PayPage;