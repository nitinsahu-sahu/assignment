import {
  Container,
  Paper,
  Typography,
} from '@mui/material';

const VerifyEmail = () => {
    return(
        <Container maxWidth="lg" className="py-8">
            <Paper elevation={3} className="p-6">
                <Typography variant="h4" className="mb-6">
                    Verify Email
                </Typography>
            </Paper>
        </Container>
    )
}

export default VerifyEmail;

