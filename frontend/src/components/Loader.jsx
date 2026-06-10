import {
    Backdrop,
    CircularProgress
} from "@mui/material";

export default function Loader({ open }) {
    return (
        <Backdrop
            open={open}
            sx={{
                zIndex: 9999
            }}
        >
            <CircularProgress />
        </Backdrop>
    );
}