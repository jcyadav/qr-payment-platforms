import { useEffect, useState } from "react";
import api from "../../services/api";

function ReportPage() {

    const [payments, setPayments] = useState([]);

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        try {

            const response =
                await api.get("/reports");

            setPayments(response.data);

        }
        catch (e) {

            console.log(e);

        }

    };

    const downloadExcel = async () => {

        try {

            const response = await api.get(
                "/reports/download",
                {
                    responseType: "blob"
                }
            );

            const url =
                window.URL.createObjectURL(
                    new Blob([response.data])
                );

            const link =
                document.createElement("a");

            link.href = url;

            link.setAttribute(
                "download",
                "payments.xlsx"
            );

            document.body.appendChild(link);

            link.click();

            link.remove();

        }
        catch (error) {

            console.log(error);

            alert(
                "Download Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h4>Payment Reports</h4>

                    <hr />

                    <button
                        className="btn btn-success mb-3"
                        onClick={downloadExcel}
                    >
                        Download Excel
                    </button>

                    <table className="table table-bordered">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Amount</th>
                                <th>Reference</th>
                                <th>Status</th>
                                <th>Branch</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                payments.map(
                                    (payment) => (

                                        <tr
                                            key={payment.id}
                                        >

                                            <td>
                                                {payment.id}
                                            </td>

                                            <td>
                                                ₹{payment.amount}
                                            </td>

                                            <td>
                                                {payment.reference}
                                            </td>

                                            <td>
                                                {payment.status}
                                            </td>

                                            <td>
                                                {
                                                    payment.branch?.name
                                                }
                                            </td>

                                        </tr>

                                    )
                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default ReportPage;