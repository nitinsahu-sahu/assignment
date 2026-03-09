import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
} from '@mui/material';
import { PhotoCamera, Save } from '@mui/icons-material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, token, logout } = useAuth();
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (user) {
      setValue('name', user.name);
      setValue('email', user.email);
    }
  }, [user, setValue]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('name', data.name);
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0]);
      }

      const response = await axios.put(
        'http://localhost:5000/api/auth/profile',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      toast.success('Profile updated successfully');
      setEditMode(false);
      window.location.reload(); // Refresh to get updated user data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" className="py-8">
      <Paper elevation={3} className="p-6">
        <Typography variant="h4" className="mb-6">
          My Profile
        </Typography>

        <Grid container spacing={4}>
          {/* Profile Image Section */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent className="flex flex-col items-center">
                <Avatar
                  src={imagePreview || (user?.image && `http://localhost:5000/uploads/${user.image}`)}
                  sx={{ width: 150, height: 150 }}
                  className="mb-4 border-4 border-blue-500"
                />
                
                {editMode && (
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<PhotoCamera />}
                    fullWidth
                  >
                    Change Photo
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      {...register('image')}
                      onChange={handleImageChange}
                    />
                  </Button>
                )}

                <Box className="mt-4 w-full">
                  <Divider className="my-2" />
                  <Typography variant="body2" color="textSecondary">
                    Member since: {new Date(user?.createdAt).toLocaleDateString()}
                  </Typography>
                  <Box className="mt-2">
                    <Chip
                      label={user?.role}
                      color={user?.role === 'admin' ? 'secondary' : 'primary'}
                      size="small"
                    />
                    <Chip
                      label={user?.isVerified ? 'Verified' : 'Unverified'}
                      color={user?.isVerified ? 'success' : 'warning'}
                      size="small"
                      className="ml-2"
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Profile Form Section */}
          <Grid item xs={12} md={8}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Card>
                <CardContent>
                  <Box className="flex justify-between items-center mb-4">
                    <Typography variant="h6">Profile Information</Typography>
                    {!editMode && (
                      <Button
                        variant="contained"
                        onClick={() => setEditMode(true)}
                      >
                        Edit Profile
                      </Button>
                    )}
                  </Box>

                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        {...register('name', { 
                          required: editMode ? 'Name is required' : false 
                        })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        disabled={!editMode}
                        variant={editMode ? 'outlined' : 'filled'}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Email"
                        value={user?.email}
                        disabled
                        variant="filled"
                        helperText="Email cannot be changed"
                      />
                    </Grid>

                    {editMode && (
                      <>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Current Password"
                            type="password"
                            {...register('currentPassword')}
                            placeholder="Enter current password to save changes"
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="New Password"
                            type="password"
                            {...register('newPassword')}
                            placeholder="Leave blank to keep current password"
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <Box className="flex gap-4">
                            <Button
                              type="submit"
                              variant="contained"
                              startIcon={<Save />}
                              disabled={loading}
                            >
                              {loading ? 'Saving...' : 'Save Changes'}
                            </Button>
                            <Button
                              variant="outlined"
                              onClick={() => setEditMode(false)}
                            >
                              Cancel
                            </Button>
                          </Box>
                        </Grid>
                      </>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </form>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Profile;