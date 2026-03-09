import React from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
} from '@mui/material';
import {
  People as PeopleIcon,
  Person as PersonIcon,
  VerifiedUser as VerifiedIcon,
  AdminPanelSettings as AdminIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutDialog, setLogoutDialog] = React.useState(false);

  const stats = [
    {
      title: 'Total Users',
      value: '150',
      icon: <PeopleIcon className="text-blue-500" />,
      color: 'bg-blue-100',
    },
    {
      title: 'Active Users',
      value: '120',
      icon: <PersonIcon className="text-green-500" />,
      color: 'bg-green-100',
    },
    {
      title: 'Verified Users',
      value: '100',
      icon: <VerifiedIcon className="text-purple-500" />,
      color: 'bg-purple-100',
    },
    {
      title: 'Admins',
      value: '5',
      icon: <AdminIcon className="text-red-500" />,
      color: 'bg-red-100',
    },
  ];

  const handleLogoutClick = () => {
    setLogoutDialog(true);
  };

  const handleLogoutConfirm = async () => {
    try {
      // Call logout from AuthContext
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    } finally {
      setLogoutDialog(false);
    }
  };

  const handleLogoutCancel = () => {
    setLogoutDialog(false);
  };

  return (
    <Container maxWidth="lg" className="py-8">
      {/* Welcome Section */}
      <Paper elevation={3} className="p-6 mb-6">
        <Box className="flex items-center gap-4">
          <Avatar
            src={user?.image && `http://localhost:5000/uploads/${user.image}`}
            sx={{ width: 80, height: 80 }}
          />
          <Box>
            <Typography variant="h4">Welcome back, {user?.name}!</Typography>
            <Typography variant="body1" color="textSecondary">
              {user?.email} • {user?.role === 'admin' ? 'Administrator' : 'Regular User'}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Stats Grid */}
      <Grid container spacing={3} className="mb-6">
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box className="flex items-center justify-between">
                  <Box>
                    <Typography color="textSecondary" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4">{stat.value}</Typography>
                  </Box>
                  <Box className={`${stat.color} p-3 rounded-full`}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Paper elevation={3} className="p-6">
        <Typography variant="h6" className="mb-4">
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate('/profile')}
              className="py-4"
            >
              View Profile
            </Button>
          </Grid>
         
          {/* Manage Users - Only visible to admin */}
          {user?.role === 'admin' && (
            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/users')}
                className="py-4"
              >
                Manage Users
              </Button>
            </Grid>
          )}

          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="outlined"
              className="py-4"
            >
              Settings
            </Button>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="outlined"
              color="error"
              startIcon={<LogoutIcon />}
              onClick={handleLogoutClick}
              className="py-4"
            >
              Logout
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={logoutDialog}
        onClose={handleLogoutCancel}
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
      >
        <DialogTitle id="logout-dialog-title">
          Confirm Logout
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="logout-dialog-description">
            Are you sure you want to logout? You will be redirected to the login page.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleLogoutCancel} color="primary">
            Cancel
          </Button>
          <Button onClick={handleLogoutConfirm} color="error" variant="contained" autoFocus>
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Dashboard;