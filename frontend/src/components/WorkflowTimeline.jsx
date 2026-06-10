import {
    Stepper,
    Step,
    StepLabel,
    Paper
} from "@mui/material";

export default function WorkflowTimeline({
    activeStep
}) {

    const steps = [
        "Business Analysis",
        "BA Approval",
        "Architecture",
        "Architecture Approval",
        "Development",
        "QA",
        "Review",
        "Completed"
    ];

    return (

        <Paper
            sx={{
                p: 3,
                mb: 3,
                borderRadius: 4
            }}
        >

            <Stepper
                activeStep={activeStep}
                alternativeLabel
            >

                {
                    steps.map(step => (

                        <Step
                            key={step}
                        >
                            <StepLabel>
                                {step}
                            </StepLabel>
                        </Step>

                    ))
                }

            </Stepper>

        </Paper>

    );
}