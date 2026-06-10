import {
    Box
} from "@mui/material";

import Header from
    "../components/Header";

export default function DashboardLayout({
    children
}) {

    return (

        <Box>

            <Header />

            <Box
                sx={{
                    p: 4
                }}
            >

                {children}

            </Box>

        </Box>

    );
}