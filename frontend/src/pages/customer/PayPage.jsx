import { useParams } from "react-router-dom";
import { useState } from "react";
import api from "../../services/api";

function PayPage() {

    const { sessionId } = useParams();

    const [paid, setPaid] = useState(false);

    const payNow = async () => {

        try {

            await api.post(
                "/pay-success/" + sessionId
            );

            setPaid(true);

        } catch (e) {

            console.log(e);

        }
    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body text-center">

                    <h2>Dummy Payment Gateway</h2>

                    <hr />

                    {
                        !paid ? (

                            <button
                                className="btn btn-success btn-lg"
                                onClick={payNow}
                            >
                                Pay Now
                            </button>

                        ) : (

                            <div>

                                <h3 className="text-success">
                                    Payment Successful
                                </h3>

                            </div>

                        )
                    }

                </div>

            </div>

        </div>

    );
}

export default PayPage;