import {
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    Box
} from "@mui/material";

import {
    RocketLaunch,
    SmartToy,
    Timeline
} from "@mui/icons-material";

import {
    useNavigate
} from "react-router-dom";

import DashboardLayout
    from "../layouts/DashboardLayout";

export default function Dashboard() {

    const navigate =
        useNavigate();

    return (

        <DashboardLayout>

            <Box
                sx={{
                    background:
                        "linear-gradient(135deg,#2563eb,#7c3aed)",
                    color: "white",
                    p: 5,
                    borderRadius: 4,
                    mb: 4
                }}
            >

                <Typography
                    variant="h3"
                    fontWeight="bold"
                >
                    AI SDLC Command Center
                </Typography>

                <Typography
                    sx={{
                        mt: 2,
                        mb: 3
                    }}
                >
                    Multi-Agent Software Delivery Platform
                </Typography>

                <Button
                    variant="contained"
                    color="inherit"
                    onClick={() =>
                        navigate("/create")
                    }
                >
                    Launch Workflow
                </Button>

            </Box>

            <Grid
                container
                spacing={3}
            >

                <Grid
                    item
                    xs={12}
                    md={4}
                >
                    <Card>
                        <CardContent>

                            <RocketLaunch />

                            <Typography
                                variant="h5"
                            >
                                AI Delivery
                            </Typography>

                            <Typography>
                                Requirement → Delivery
                            </Typography>

                        </CardContent>
                    </Card>
                </Grid>

                <Grid
                    item
                    xs={12}
                    md={4}
                >
                    <Card>
                        <CardContent>

                            <SmartToy />

                            <Typography
                                variant="h5"
                            >
                                5 AI Agents
                            </Typography>

                            <Typography>
                                BA, Architect,
                                Developer,
                                QA, Reviewer
                            </Typography>

                        </CardContent>
                    </Card>
                </Grid>

                <Grid
                    item
                    xs={12}
                    md={4}
                >
                    <Card>
                        <CardContent>

                            <Timeline />

                            <Typography
                                variant="h5"
                            >
                                Human In Loop
                            </Typography>

                            <Typography>
                                Approval Driven Workflow
                            </Typography>

                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

        </DashboardLayout>

    );
}