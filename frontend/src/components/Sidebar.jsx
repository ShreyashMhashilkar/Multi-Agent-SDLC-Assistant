import {
    Box,
    Toolbar
} from "@mui/material";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout({
    children
}) {

    return (

        <Box
            sx={{
                display: "flex"
            }}
        >

            <Header />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    background: "#f5f7fb",
                    minHeight: "100vh"
                }}
            >

                <Toolbar />

                {children}

            </Box>

        </Box>
    );
}