import PrivateRoutes from "../components/PrivateRoutes";
import LayoutDefault from "../layout/layoutDefault";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Answers from "../pages/Answers";
import Quizz from "../pages/Quizz";
import Result from "../pages/Result";
import Topic from "../pages/Topic";
import Logout from "../pages/Logout";

export const routes = [
    {
        path: "/",
        element: <LayoutDefault />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/logout",
                element: <Logout />
            },
            {
                element: <PrivateRoutes />,
                children: [
                    {
                        path: "/answers",
                        element: <Answers />
                    },
                    {
                        path: "/quizz/:id",
                        element: <Quizz />
                    },
                    {
                        path: "/result/:id",
                        element: <Result />
                    },
                    {
                        path: "/topic",
                        element: <Topic />
                    }
                ]
            },
        ]
    }
];
