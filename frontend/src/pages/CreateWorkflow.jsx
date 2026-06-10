import {
    Card,
    CardContent,
    Typography,
    TextField,
    Button
} from "@mui/material";

import {
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import DashboardLayout
    from "../layouts/DashboardLayout";

import api
    from "../api/WorkflowApi";

export default function CreateWorkflow() {

    const navigate =
        useNavigate();

    const [requirement, setRequirement] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const handleSubmit = async () => {

        try {

            setLoading(true);

            const response =
                await api.post(
                    "/workflow/start",
                    {
                        requirement
                    }
                );

            navigate(
                `/result/${response.data.thread_id}`
            );

        } catch (error) {

    console.error(
        "FULL ERROR:",
        error
    );

    console.error(
        "RESPONSE:",
        error.response
    );

    alert(
        JSON.stringify(
            error.response?.data ||
            error.message
        )
    );


        } finally {

            setLoading(false);
        }
    };

    return (

        <DashboardLayout>

            <Card>

                <CardContent>

                    <Typography
                        variant="h4"
                        gutterBottom
                    >
                        Create Workflow
                    </Typography>

                    <TextField
                        fullWidth
                        multiline
                        rows={8}
                        label="Project Requirement"
                        value={requirement}
                        onChange={(e) =>
                            setRequirement(
                                e.target.value
                            )
                        }
                    />

                    <Button
                        variant="contained"
                        sx={{ mt: 3 }}
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Starting..."
                                : "Start Workflow"
                        }
                    </Button>

                </CardContent>

            </Card>

        </DashboardLayout>

    );
}