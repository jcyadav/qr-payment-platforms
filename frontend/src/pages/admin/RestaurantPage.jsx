import { useEffect, useState } from "react";
import api from "../../services/api";

function RestaurantPage() {

    const [restaurants, setRestaurants] = useState([]);

    const [name, setName] = useState("");

    useEffect(() => {

        loadRestaurants();

    }, []);

    const loadRestaurants = async () => {

        try {

            const response =
                await api.get("/restaurants");

            setRestaurants(response.data);

        }
        catch (e) {

            console.log(e);

        }

    };

    const saveRestaurant = async () => {

        try {

            await api.post(
                "/restaurants",
                {
                    name
                }
            );

            setName("");

            loadRestaurants();

        }
        catch (e) {

            console.log(e);

        }

    };

    const deleteRestaurant = async (id) => {

        if (!window.confirm(
            "Delete Restaurant?"
        ))
            return;

        await api.delete(
            "/restaurants/" + id
        );

        loadRestaurants();

    };

    return (

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-body">

                    <h4>Restaurant Management</h4>

                    <hr />

                    <div className="row">

                        <div className="col-md-8">

                            <input
                                className="form-control"
                                placeholder="Restaurant Name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                            />

                        </div>

                        <div className="col-md-4">

                            <button
                                className="btn btn-primary w-100"
                                onClick={saveRestaurant}
                            >
                                Add Restaurant
                            </button>

                        </div>

                    </div>

                    <hr />

                    <table className="table table-bordered">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                           {
                                restaurants.map((restaurant, index) => (
                                <tr key={restaurant.id}>
                                    <td>{index + 1}</td>
                                            <td>
                                                {restaurant.name}
                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        deleteRestaurant(
                                                            restaurant.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>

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

export default RestaurantPage;