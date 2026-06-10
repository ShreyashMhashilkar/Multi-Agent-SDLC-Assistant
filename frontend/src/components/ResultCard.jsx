import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

export default function ResultCard({
    title,
    content
}) {

    return (
        <Card sx={{ mb: 2 }}>
            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    {title}
                </Typography>

                <Typography>
                    {content}
                </Typography>

            </CardContent>
        </Card>
    );
}