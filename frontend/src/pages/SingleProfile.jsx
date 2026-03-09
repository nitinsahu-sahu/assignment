import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  ArrowBack,
  Email,
  Person,
  CalendarToday,
  VerifiedUser,
  AdminPanelSettings,
} from '@mui/icons-material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const SingleProfile = () => {
  const { id } = useParams(); // Get user ID from URL
  const navigate = useNavigate();
  const { token, user: currentUser } = useAuth();
  
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchUserProfile();
    }
  }, [id]);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get(
        `http://localhost:5000/api/users/${id}`, // Correct endpoint for single user
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError(error.response?.data?.message || 'Failed to fetch profile');
      toast.error(error.response?.data?.message || 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <Container maxWidth="lg" className="py-8">
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !profile) {
    return (
      <Container maxWidth="lg" className="py-8">
        <Alert severity="error" className="mb-4">
          {error || 'Profile not found'}
        </Alert>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          variant="contained"
        >
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="py-8">
      {/* Back Button */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate(-1)}
        className="mb-4"
        variant="outlined"
      >
        Back
      </Button>

      <Paper elevation={3} className="p-6">
        <Typography variant="h4" className="mb-6">
          User Profile
        </Typography>

        <Grid container spacing={4}>
          {/* Profile Image and Basic Info */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent className="flex flex-col items-center">
                <Avatar
                  src={profile.image ? `http://localhost:5000/uploads/${profile.image}` : undefined}
                  sx={{ width: 150, height: 150 }}
                  className="mb-4 border-4 border-blue-500"
                >
                  {profile.name?.charAt(0).toUpperCase()}
                </Avatar>
                
                <Typography variant="h5" className="text-center">
                  {profile.name}
                </Typography>
                
                <Typography variant="body2" color="textSecondary" className="text-center mb-3">
                  {profile.email}
                </Typography>

                <Box className="flex gap-2 mb-3">
                  <Chip
                    icon={<VerifiedUser />}
                    label={profile.isVerified ? 'Verified' : 'Unverified'}
                    color={profile.isVerified ? 'success' : 'warning'}
                    size="small"
                  />
                  <Chip
                    icon={<AdminPanelSettings />}
                    label={profile.role}
                    color={profile.role === 'admin' ? 'secondary' : 'primary'}
                    size="small"
                  />
                </Box>

                <Divider className="w-full my-3" />

                <Box className="w-full">
                  <Typography variant="body2" color="textSecondary" className="flex items-center gap-2 mb-2">
                    <CalendarToday fontSize="small" />
                    Member since: {formatDate(profile.createdAt)}
                  </Typography>
                  
                  {profile.updatedAt !== profile.createdAt && (
                    <Typography variant="body2" color="textSecondary" className="flex items-center gap-2">
                      <CalendarToday fontSize="small" />
                      Last updated: {formatDate(profile.updatedAt)}
                    </Typography>
                  )}
                </Box>

                {/* Show edit button if it's current user's profile or admin */}
                {(currentUser?.id === profile.id || currentUser?.role === 'admin') && (
                  <Button
                    variant="contained"
                    fullWidth
                    className="mt-4"
                    disabled={profile.role === "user"}
                    onClick={() => navigate(`/profile/edit/${profile.id}`)}
                  >
                    Edit Profile
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Detailed Information */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" className="mb-4">
                  Profile Information
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Box className="bg-gray-50 p-4 rounded-lg">
                      <Typography variant="subtitle2" color="textSecondary" className="flex items-center gap-2 mb-2">
                        <Person fontSize="small" />
                        Full Name
                      </Typography>
                      <Typography variant="body1">{profile.name}</Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Box className="bg-gray-50 p-4 rounded-lg">
                      <Typography variant="subtitle2" color="textSecondary" className="flex items-center gap-2 mb-2">
                        <Email fontSize="small" />
                        Email Address
                      </Typography>
                      <Typography variant="body1">{profile.email}</Typography>
                    </Box>
                  </Grid>

                  {/* Additional details if available */}
                  {profile.bio && (
                    <Grid item xs={12}>
                      <Box className="bg-gray-50 p-4 rounded-lg">
                        <Typography variant="subtitle2" color="textSecondary" className="mb-2">
                          Bio
                        </Typography>
                        <Typography variant="body1">{profile.bio}</Typography>
                      </Box>
                    </Grid>
                  )}

                  {profile.location && (
                    <Grid item xs={12} sm={6}>
                      <Box className="bg-gray-50 p-4 rounded-lg">
                        <Typography variant="subtitle2" color="textSecondary" className="mb-2">
                          Location
                        </Typography>
                        <Typography variant="body1">{profile.location}</Typography>
                      </Box>
                    </Grid>
                  )}

                  {profile.phone && (
                    <Grid item xs={12} sm={6}>
                      <Box className="bg-gray-50 p-4 rounded-lg">
                        <Typography variant="subtitle2" color="textSecondary" className="mb-2">
                          Phone
                        </Typography>
                        <Typography variant="body1">{profile.phone}</Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default SingleProfile;