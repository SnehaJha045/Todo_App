import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Todo from "./pages/Todo";
import API_URL from "./services/api";

function App() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the user has an active session
    useEffect(() => {

        const checkSession = async () => {

            try {

                const response = await fetch(`${API_URL}/users/me`, {
                    method: "GET",
                    credentials: "include"
                });

                const data = await response.json();

                if (response.ok && data.success) {

                    setUser(data.user);

                } else {

                    setUser(null);

                }

            } catch (error) {

                console.error("Session check failed:", error);
                setUser(null);

            } finally {

                setLoading(false);

            }
        };

        checkSession();

    }, []);


    // Logout user
    const handleLogout = async () => {

        try {

            const response = await fetch(`${API_URL}/users/logout`, {
                method: "POST",
                credentials: "include"
            });

            const data = await response.json();

            if (response.ok) {

                setUser(null);

            } else {

                alert(data.message || "Logout failed");

            }

        } catch (error) {

            console.error("Logout error:", error);

        }
    };


    // Wait until session check finishes
    if (loading) {

        return <h2>Loading...</h2>;

    }

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Navigate to={user ? "/todo" : "/login"} />
                    }
                />

                <Route
                    path="/register"
                    element={
                        user ? <Navigate to="/login" /> : <Register />
                    }
                />

                <Route
                    path="/login"
                    element={
                        user ? (
                            <Navigate to="/todo" />
                        ) : (
                            <Login setUser={setUser} />
                        )
                    }
                />

                <Route
                    path="/todo"
                    element={
                        user ? (
                            <Todo
                                user={user}
                                onLogout={handleLogout}
                            />
                        ) : (
                            <Navigate to="/login" />
                        )
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
