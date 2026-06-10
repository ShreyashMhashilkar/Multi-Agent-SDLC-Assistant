import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from "@mui/material";

import {
    Dashboard,
    AddTask,
    SmartToy
} from "@mui/icons-material";

import {
    useNavigate
} from "react-router-dom";

export default function Header() {

    const navigate =
        useNavigate();

    return (

        <AppBar
            position="sticky"
            sx={{
                background:
                    "linear-gradient(90deg,#0f172a,#1e293b)"
            }}
        >

            <Toolbar>

                <SmartToy
                    sx={{
                        mr: 2
                    }}
                />

                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        fontWeight: 700
                    }}
                >
                    AI SDLC Command Center
                </Typography>

                <Box>

                    <Button
                        color="inherit"
                        startIcon={
                            <Dashboard />
                        }
                        onClick={() =>
                            navigate("/")
                        }
                    >
                        Dashboard
                    </Button>

                    <Button
                        color="inherit"
                        startIcon={
                            <AddTask />
                        }
                        onClick={() =>
                            navigate("/create")
                        }
                    >
                        New Workflow
                    </Button>

                </Box>

            </Toolbar>

        </AppBar>

    );
}