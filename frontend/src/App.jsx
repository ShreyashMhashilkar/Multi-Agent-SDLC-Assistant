import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CreateWorkflow from "./pages/CreateWorkflow";
import WorkflowResult from "./pages/WorkflowResult";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Dashboard />}
                />

                <Route
                    path="/create"
                    element={<CreateWorkflow />}
                />

                <Route
                    path="/result/:threadId"
                    element={<WorkflowResult />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;