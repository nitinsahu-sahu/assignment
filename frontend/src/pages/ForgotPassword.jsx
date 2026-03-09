import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { MailOutline as MailIcon, ArrowBack } from '@mui/icons-material';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      
      const response = await axios.post(
        'http://localhost:5000/api/auth/forgot-password',
        { email: data.email }
      );

      setSubmittedEmail(data.email);
      setEmailSent(true);
      toast.success(response.data.message || 'Password reset link sent to your email!');
      
    } catch (error) {
      console.error('Forgot password error:', error);
      toast.error(error.response?.data?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  const handleResendEmail = async () => {
    if (!submittedEmail) return;
    
    try {
      setLoading(true);
      const response = await axios.post(
        'http://localhost:5000/api/auth/forgot-password',
        { email: submittedEmail }
      );
      toast.success('Reset link resent successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to resend email');
    } finally {
      setLoading(false);
    }
  };

  if (emailSent) {
    return (
      <Container maxWidth="sm" className="py-8">
        <Paper elevation={3} className="p-8">
          <Box className="text-center">
            <MailIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            
            <Typography variant="h5" className="mb-3">
              Check Your Email
            </Typography>
            
            <Typography variant="body1" color="textSecondary" className="mb-4">
              We have sent a password reset link to:
            </Typography>
            
            <Typography variant="h6" className="mb-4 text-blue-600">
              {submittedEmail}
            </Typography>
            
            <Alert severity="info" className="mb-4 text-left">
              <Typography variant="body2">
                <strong>Note:</strong> The reset link will expire in 1 hour. 
                If you don't see the email, please check your spam folder.
              </Typography>
            </Alert>
            
            <Box className="flex flex-col gap-3">
              <Button
                variant="contained"
                onClick={handleResendEmail}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Resend Email'}
              </Button>
              
              <Button
                variant="outlined"
                onClick={() => navigate('/login')}
                startIcon={<ArrowBack />}
              >
                Back to Login
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" className="py-8">
      <Paper elevation={3} className="p-8">
        <Typography variant="h4" className="mb-2 text-center">
          Forgot Password?
        </Typography>
        
        <Typography variant="body1" color="textSecondary" className="mb-6 text-center">
          Enter your email address and we'll send you a link to reset your password.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            placeholder="Enter your registered email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Please enter a valid email address',
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
            variant="outlined"
            disabled={loading}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            className="py-3"
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Send Reset Link'
            )}
          </Button>

          <Box className="text-center mt-4">
            <Button
              onClick={() => navigate('/login')}
              startIcon={<ArrowBack />}
              color="primary"
            >
              Back to Login
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default ForgotPassword;