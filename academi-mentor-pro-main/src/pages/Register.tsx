import { useState } from "react";
import { Box, Button, Container, TextField, Typography, Paper, Grid, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";

const DEPARTMENTS = ["CSE", "IT", "ECE", "EEE", "MECH", "CIVIL", "AIDS"];

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: "", registerNumber: "", department: "CSE", year: "1", semester: "1", email: "", password: "", confirm: ""
    });
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirm) {
            return setError("Passwords do not match");
        }

        try {
            const { data } = await api.post("/auth/register", formData);
            if (data && data.success) {
                navigate('/login');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || "Registration failed");
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4, mb: 8 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                    Student Registration
                </Typography>

                {error && (
                    <Typography color="error" variant="body2" sx={{ textAlign: 'center', mb: 2 }}>
                        {error}
                    </Typography>
                )}

                <Box component="form" onSubmit={handleRegister} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField label="Full Name" name="fullName" required fullWidth value={formData.fullName} onChange={handleChange} />
                    <TextField label="Register Number" name="registerNumber" required fullWidth value={formData.registerNumber} onChange={handleChange} />

                    <TextField select label="Department" name="department" required fullWidth value={formData.department} onChange={handleChange}>
                        {DEPARTMENTS.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                    </TextField>

                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                        <TextField select label="Year" name="year" required fullWidth value={formData.year} onChange={handleChange}>
                            {[1, 2, 3, 4].map(y => <MenuItem key={y} value={String(y)}>{y}</MenuItem>)}
                        </TextField>
                        <TextField select label="Semester" name="semester" required fullWidth value={formData.semester} onChange={handleChange}>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(s => <MenuItem key={s} value={String(s)}>{s}</MenuItem>)}
                        </TextField>
                    </Box>

                    <TextField label="Email" name="email" type="email" required fullWidth value={formData.email} onChange={handleChange} />
                    <TextField label="Password" name="password" type="password" required fullWidth value={formData.password} onChange={handleChange} />
                    <TextField label="Confirm Password" name="confirm" type="password" required fullWidth value={formData.confirm} onChange={handleChange} />

                    <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 2 }}>
                        Register
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
