import { useState } from "react";
import {
    Box, Button, Container, TextField, Typography, Paper,
    Link as MuiLink, Divider, Chip, Stack
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../lib/auth";

interface DemoCredential { label: string; email: string; password: string; role: string; }

const DEMO_CREDENTIALS: DemoCredential[] = [
    { label: "Student", email: "harini@gmail.com", password: "12345", role: "student" },
    { label: "Faculty", email: "faculty@gmail.com", password: "12345", role: "faculty" },
    { label: "Admin", email: "admin@gmail.com", password: "admin123", role: "admin" },
];

export default function Login() {
    const navigate = useNavigate();
    const { refresh } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const { data } = await api.post("/auth/login", { email, password });
            if (data && data.success && data.user) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                await refresh();
                const role = (data.user.role || '').toLowerCase();
                if (role === 'admin') navigate('/admin');
                else if (role === 'faculty') navigate('/faculty');
                else navigate('/student');
            } else {
                setError("Login failed. Please check your credentials.");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    const fillDemo = (cred: DemoCredential) => {
        setEmail(cred.email);
        setPassword(cred.password);
        setError("");
    };

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold', mb: 3 }}>
                    Login
                </Typography>

                {error && (
                    <Typography color="error" variant="body2" sx={{ textAlign: 'center', mb: 2 }}>
                        {error}
                    </Typography>
                )}

                <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                        label="Email" type="email" variant="outlined" fullWidth required
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        id="login-email"
                    />
                    <TextField
                        label="Password" type="password" variant="outlined" fullWidth required
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        id="login-password"
                    />
                    <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 1 }} disabled={loading} id="login-submit">
                        {loading ? "Signing in..." : "Login"}
                    </Button>

                    <Typography variant="body2" align="center" sx={{ mt: 1 }}>
                        Don't have an account? <MuiLink component={RouterLink} to="/register">Register</MuiLink>
                    </Typography>
                </Box>

                {/* ── Demo Credentials ── */}
                <Divider sx={{ my: 3 }}>
                    <Chip label="Demo Credentials" size="small" />
                </Divider>

                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5, textAlign: 'center' }}>
                    Click any account below to auto-fill the login form
                </Typography>

                <Stack spacing={1.5}>
                    {DEMO_CREDENTIALS.map((cred) => (
                        <Box
                            key={cred.role}
                            onClick={() => fillDemo(cred)}
                            sx={{
                                border: '1px dashed',
                                borderColor: 'divider',
                                borderRadius: 2,
                                p: 1.5,
                                cursor: 'pointer',
                                transition: 'all 0.15s',
                                '&:hover': { borderColor: 'primary.main', bgcolor: 'primary.50' },
                            }}
                        >
                            <Typography variant="subtitle2" fontWeight="bold" color="primary">
                                {cred.label} Demo Account
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                📧 {cred.email}&nbsp;&nbsp;🔑 {cred.password}
                            </Typography>
                        </Box>
                    ))}
                </Stack>

                <Typography variant="caption" color="text.secondary" align="center" sx={{ mt: 3, display: 'block' }}>
                    Faculty accounts are managed by the administrator. If you experience login issues, please contact the system administrator.
                </Typography>
            </Paper>
        </Container>
    );
}
