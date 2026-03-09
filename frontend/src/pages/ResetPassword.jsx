import React, { useState, useEffect } from 'react';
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
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { LockReset as LockResetIcon, Visibility, VisibilityOff } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tokenValid, setTokenValid] = useState(true);
  const [resetSuccess, setResetSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch('password');

  // Verify token on component mount
  useEffect(() => {
    // Optional: Verify if token is valid
    const verifyToken = async () => {
      try {
        // You can add a token verification endpoint if needed
        // For now, we'll assume token is valid
        setTokenValid(true);
      } catch (error) {
        setTokenValid(false);
      }
    };
    
    if (token) {
      verifyToken();
    } else {
      setTokenValid(false);
    }
  }, [token]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      
      const response = await axios.post(
        `http://localhost:5000/api/auth/reset-password/${token}`,
        { password: data.password }
      );

      setResetSuccess(true);
      toast.success(response.data.message || 'Password reset successful!');
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      console.error('Reset password error:', error);
      toast.error(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  if (!tokenValid) {
    return (
      <Container maxWidth="sm" className="py-8">
        <Paper elevation={3} className="p-8">
          <Alert severity="error" className="mb-4">
            Invalid or expired reset link. Please request a new password reset.
          </Alert>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate('/forgot-password')}
          >
            Request New Link
          </Button>
        </Paper>
      </Container>
    );
  }

  if (resetSuccess) {
    return (
      <Container maxWidth="sm" className="py-8">
        <Paper elevation={3} className="p-8 text-center">
          <LockResetIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
          
          <Typography variant="h5" className="mb-3">
            Password Reset Successful!
          </Typography>
          
          <Typography variant="body1" color="textSecondary" className="mb-4">
            Your password has been successfully reset.
          </Typography>
          
          <Alert severity="success" className="mb-4">
            Redirecting to login page in 3 seconds...
          </Alert>
          
          <Button
            variant="contained"
            onClick={() => navigate('/login')}
          >
            Go to Login Now
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" className="py-8">
      <Paper elevation={3} className="p-8">
        <Box className="text-center mb-6">
          <LockResetIcon sx={{ fontSize: 50, color: 'primary.main' }} />
          <Typography variant="h4" className="mt-2">
            Reset Password
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Enter your new password below
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* New Password Field */}
          <TextField
            fullWidth
            label="New Password"
            type={showPassword ? 'text' : 'password'}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
              pattern: {
                value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                message: 'Password must contain at least one letter and one number',
              },
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
            variant="outlined"
            disabled={loading}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Confirm Password Field */}
          <TextField
            fullWidth
            label="Confirm New Password"
            type={showConfirmPassword ? 'text' : 'password'}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === password || 'Passwords do not match',
            })}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            variant="outlined"
            disabled={loading}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Password Requirements */}
          <Alert severity="info" className="mb-4">
            <Typography variant="body2">
              <strong>Password requirements:</strong>
              <ul className="mt-1 list-disc list-inside">
                <li>Minimum 6 characters</li>
                <li>At least one letter</li>
                <li>At least one number</li>
              </ul>
            </Typography>
          </Alert>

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
              'Reset Password'
            )}
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default ResetPassword;