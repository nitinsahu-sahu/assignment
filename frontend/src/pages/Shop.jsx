import {
  Container,
  Paper,
  Typography,
} from '@mui/material';

const Shop = () => {
    return(
        <Container maxWidth="lg" className="py-8">
            <Paper elevation={3} className="p-6">
                <Typography variant="h4" className="mb-6">
                    Shop
                </Typography>
            </Paper>
        </Container>
    )
}

export default Shop;

