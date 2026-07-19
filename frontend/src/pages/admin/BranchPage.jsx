import { useEffect, useState } from "react";
import api from "../../services/api";

function BranchPage() {

    const [branches, setBranches] = useState([]);
    const [restaurants, setRestaurants] = useState([]);

    const [restaurantId, setRestaurantId] = useState("");
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState(1);

    useEffect(() => {

        loadBranches();
        loadRestaurants();

    }, []);

    const loadBranches = async () => {

        try {

            const response = await api.get("/branches");

            setBranches(response.data);

        }
        catch (e) {

            console.log(e);

        }

    };

    const loadRestaurants = async () => {

        try {

            const response = await api.get("/restaurants");

            setRestaurants(response.data);

        }
        catch (e) {

            console.log(e);

        }

    };

    const saveBranch = async () => {

        try {

            await api.post("/branches", {
                restaurant_id: restaurantId,
                name,
                address,
                status
            });

            setRestaurantId("");
            setName("");
            setAddress("");
            setStatus(1);

            loadBranches();

        }
        catch (e) {

            console.log(e);

        }

    };

    const deleteBranch = async (id) => {

        if (!window.confirm("Delete Branch?"))
            return;

        await api.delete("/branches/" + id);

        loadBranches();

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h4>Branch Management</h4>

                    <hr />

                    <div className="row">

                        <div className="col-md-3">

                            <select
                                className="form-control"
                                value={restaurantId}
                                onChange={(e) =>
                                    setRestaurantId(e.target.value)
                                }
                            >

                                <option value="">
                                    Select Restaurant
                                </option>

                                {
                                    restaurants.map((restaurant) => (

                                        <option
                                            key={restaurant.id}
                                            value={restaurant.id}
                                        >
                                            {restaurant.name}
                                        </option>

                                    ))
                                }

                            </select>

                        </div>

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Branch Name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Address"
                                value={address}
                                onChange={(e) =>
                                    setAddress(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-3">

                            <button
                                className="btn btn-primary w-100"
                                onClick={saveBranch}
                            >
                                Add Branch
                            </button>

                        </div>

                    </div>

                    <hr />

                    <table className="table table-bordered">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Restaurant</th>
                                <th>Branch</th>
                                <th>Address</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                     branches.map((branch, index) => (
                                <tr key={branch.id}>
                                    <td>{index + 1}</td>

                                        <td>
                                            {branch.restaurant?.name}
                                        </td>

                                        <td>
                                            {branch.name}
                                        </td>

                                        <td>
                                            {branch.address}
                                        </td>

                                        <td>
                                            {
                                                branch.status
                                                    ? "Active"
                                                    : "Inactive"
                                            }
                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteBranch(branch.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default BranchPage;