import {
    Card,
    CardContent,
    Typography,
    Button,
    Stack,
    Divider,
    Chip,
    Grid,
    Paper,
    Alert
} from "@mui/material";

import {
    CheckCircle,
    SmartToy,
    Architecture,
    Psychology,
    BugReport,
    Reviews
} from "@mui/icons-material";

import {
    useParams
} from "react-router-dom";

import {
    useEffect,
    useState
} from "react";

import DashboardLayout
    from "../layouts/DashboardLayout";

import WorkflowTimeline
    from "../components/WorkflowTimeline";

import api
    from "../api/WorkflowApi";

export default function WorkflowResult() {

    const { threadId } =
        useParams();

    const [data, setData] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    useEffect(() => {

        fetchWorkflow();

    }, []);

    const fetchWorkflow = async () => {

        try {

            const response =
                await api.get(
                    `/workflow/result/${threadId}`
                );

            setData(
                response.data
            );

        } catch (error) {

            console.error(error);
        }
    };

    const handleApproval = async (
        approved
    ) => {

        try {

            setLoading(true);

            await api.post(
                "/workflow/resume",
                {
                    thread_id: threadId,
                    approved
                }
            );

            await fetchWorkflow();

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    const getStep = () => {

        if (
            data?.current_stage ===
            "Business Analysis"
        ) {
            return 1;
        }

        if (
            data?.current_stage ===
            "Architecture"
        ) {
            return 3;
        }

        if (
            data?.current_stage ===
            "COMPLETED"
        ) {
            return 7;
        }

        return 0;
    };

    if (!data) {

        return (

            <DashboardLayout>

                <Typography>
                    Loading...
                </Typography>

            </DashboardLayout>

        );
    }

    return (

        <DashboardLayout>

            <WorkflowTimeline
                activeStep={getStep()}
            />

            <Card
                sx={{
                    mb: 3,
                    borderRadius: 4,
                    background:
                        "linear-gradient(135deg,#0f172a,#1e293b)",
                    color: "white"
                }}
            >

                <CardContent>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                    >
                        AI Workflow Command Center
                    </Typography>

                    <Typography
                        sx={{ mt: 1 }}
                    >
                        Thread:
                        {" "}
                        {data.thread_id}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{ mt: 2 }}
                    >

                        <Chip
                            label={data.status}
                            color="success"
                        />

                        <Chip
                            label={
                                data.current_stage
                            }
                            color="primary"
                        />

                    </Stack>

                </CardContent>

            </Card>

            {
                data.status ===
                "COMPLETED" && (

                    <Alert
                        severity="success"
                        sx={{
                            mb: 3
                        }}
                    >
                        Workflow Completed Successfully.
                        All AI Agents executed.
                    </Alert>

                )
            }

            <Grid
                container
                spacing={3}
            >

                <Grid
                    item
                    xs={12}
                    md={8}
                >

                    {
                        data.current_stage ===
                        "Business Analysis" && (

                            <Card
                                sx={{
                                    borderRadius: 4,
                                    border:
                                        "2px solid #1976d2"
                                }}
                            >

                                <CardContent>

                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                    >
                                        📋 Business Analysis Approval
                                    </Typography>

                                    <Divider
                                        sx={{
                                            mb: 2
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            whiteSpace:
                                                "pre-wrap"
                                        }}
                                    >
                                        {
                                            data.business_analysis
                                        }
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        sx={{
                                            mt: 3
                                        }}
                                    >

                                        <Button
                                            variant="contained"
                                            disabled={
                                                loading
                                            }
                                            onClick={() =>
                                                handleApproval(
                                                    true
                                                )
                                            }
                                        >
                                            Approve
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                        >
                                            Reject
                                        </Button>

                                    </Stack>

                                </CardContent>

                            </Card>

                        )
                    }

                    {
                        data.current_stage ===
                        "Architecture" && (

                            <Card
                                sx={{
                                    borderRadius: 4,
                                    border:
                                        "2px solid #7c3aed"
                                }}
                            >

                                <CardContent>

                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                    >
                                        🏗 Architecture Approval
                                    </Typography>

                                    <Divider
                                        sx={{
                                            mb: 2
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            whiteSpace:
                                                "pre-wrap"
                                        }}
                                    >
                                        {
                                            data.architecture
                                        }
                                    </Typography>

                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        sx={{
                                            mt: 3
                                        }}
                                    >

                                        <Button
                                            variant="contained"
                                            disabled={
                                                loading
                                            }
                                            onClick={() =>
                                                handleApproval(
                                                    true
                                                )
                                            }
                                        >
                                            Approve
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                        >
                                            Reject
                                        </Button>

                                    </Stack>

                                </CardContent>

                            </Card>

                        )
                    }

                    {
                        data.status ===
                        "COMPLETED" && (

                            <>

                                <Card
                                    sx={{
                                        mt: 3,
                                        borderRadius: 4,
                                        boxShadow: 5
                                    }}
                                >

                                    <CardContent>

                                        <Typography
                                            variant="h5"
                                        >
                                            📋 Business Analysis
                                        </Typography>

                                        <Divider
                                            sx={{
                                                my: 2
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                whiteSpace:
                                                    "pre-wrap"
                                            }}
                                        >
                                            {
                                                data.business_analysis
                                            }
                                        </Typography>

                                    </CardContent>

                                </Card>

                                <Card
                                    sx={{
                                        mt: 3,
                                        borderRadius: 4,
                                        boxShadow: 5
                                    }}
                                >

                                    <CardContent>

                                        <Typography
                                            variant="h5"
                                        >
                                            🏗 Architecture
                                        </Typography>

                                        <Divider
                                            sx={{
                                                my: 2
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                whiteSpace:
                                                    "pre-wrap"
                                            }}
                                        >
                                            {
                                                data.architecture
                                            }
                                        </Typography>

                                    </CardContent>

                                </Card>

                                <Card
                                    sx={{
                                        mt: 3,
                                        borderRadius: 4,
                                        boxShadow: 5
                                    }}
                                >

                                    <CardContent>

                                        <Typography
                                            variant="h5"
                                        >
                                            👨‍💻 Development Plan
                                        </Typography>

                                        <Divider
                                            sx={{
                                                my: 2
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                whiteSpace:
                                                    "pre-wrap"
                                            }}
                                        >
                                            {
                                                data.development_plan
                                            }
                                        </Typography>

                                    </CardContent>

                                </Card>

                                <Card
                                    sx={{
                                        mt: 3,
                                        borderRadius: 4,
                                        boxShadow: 5
                                    }}
                                >

                                    <CardContent>

                                        <Typography
                                            variant="h5"
                                        >
                                            🧪 Test Cases
                                        </Typography>

                                        <Divider
                                            sx={{
                                                my: 2
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                whiteSpace:
                                                    "pre-wrap"
                                            }}
                                        >
                                            {
                                                data.test_cases
                                            }
                                        </Typography>

                                    </CardContent>

                                </Card>

                                <Card
                                    sx={{
                                        mt: 3,
                                        borderRadius: 4,
                                        boxShadow: 5
                                    }}
                                >

                                    <CardContent>

                                        <Typography
                                            variant="h5"
                                        >
                                            🔍 Review Report
                                        </Typography>

                                        <Divider
                                            sx={{
                                                my: 2
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                whiteSpace:
                                                    "pre-wrap"
                                            }}
                                        >
                                            {
                                                data.review_report
                                            }
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </>

                        )
                    }

                </Grid>

                <Grid
                    item
                    xs={12}
                    md={4}
                >

                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 4
                        }}
                    >

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Agent Activity Feed
                        </Typography>

                        <Divider
                            sx={{
                                mb: 2
                            }}
                        />

                        <Stack
                            spacing={2}
                        >

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <SmartToy />
                                <Typography>
                                    BA Agent Executed
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <Architecture />
                                <Typography>
                                    Architect Agent Executed
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <Psychology />
                                <Typography>
                                    Developer Agent Executed
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <BugReport />
                                <Typography>
                                    QA Agent Executed
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <Reviews />
                                <Typography>
                                    Reviewer Agent Executed
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={1}
                            >
                                <CheckCircle />
                                <Typography>
                                    Workflow Completed
                                </Typography>
                            </Stack>

                        </Stack>

                    </Paper>

                </Grid>

            </Grid>

        </DashboardLayout>

    );
}