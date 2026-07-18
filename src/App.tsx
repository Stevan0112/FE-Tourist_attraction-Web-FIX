import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
    return <RouterProvider router={router} />;

    <ScrollToTop />
}