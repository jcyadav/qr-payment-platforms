import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

function TransactionPage() {

    const { sessionId } = useParams();

    const [transaction, setTransaction] = useState(null);

    useEffect(() => {

        loadTransaction();

    }, []);

    const loadTransaction = async () => {

        try {

            const response = await api.get(
                "/transaction/" + sessionId
            );

            setTransaction(response.data);

        }
        catch (e) {

            console.log(e);

        }

    };

    if (!transaction)
        return <h3 className="text-center mt-5">Loading...</h3>;

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h2>Transaction Details</h2>

                    <hr />

                    <p>
                        <strong>Session ID :</strong>
                        {" "}
                        {transaction.session_id}
                    </p>

                    <p>
                        <strong>Amount :</strong>
                        {" "}
                        ₹{transaction.amount}
                    </p>

                    <p>
                        <strong>Reference :</strong>
                        {" "}
                        {transaction.reference}
                    </p>

                    <p>
                        <strong>Status :</strong>
                        {" "}
                        {transaction.status}
                    </p>

                    <p>
                        <strong>Branch :</strong>
                        {" "}
                        {transaction.branch?.name}
                    </p>

                </div>

            </div>

        </div>

    );

}

export default TransactionPage;