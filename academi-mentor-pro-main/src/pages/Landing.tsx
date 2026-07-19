import { Box, Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Landing() {
    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
            <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold' }} color="primary" gutterBottom>
                    EduAnalytics
                </Typography>
                <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
                    AI-powered academic performance analytics and personalized learning recommendations. Elevate education through insightful data.
                </Typography>
                <Box sx={{ mt: 4, display: 'flex', gap: 3, justifyContent: 'center' }}>
                    <Button variant="contained" size="large" component={RouterLink} to="/login" sx={{ px: 4, py: 1.5 }}>
                        Login
                    </Button>
                    <Button variant="outlined" size="large" color="primary" component={RouterLink} to="/register" sx={{ px: 4, py: 1.5 }}>
                        Student Register
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}
