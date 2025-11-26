import React from 'react';
import { Link } from 'react-router-dom';


import { Box, Typography, Button } from '@mui/material';

const NotFoundPage = () => {
    return (
        
        <Box 
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh', 
                textAlign: 'center',
                p: 4,
            }}
        >
           
            <Typography 
                variant="h1" 
                component="div" 
                sx={{ 
                    fontSize: '6rem', 
                    fontWeight: 'extrabold',
                    color: 'error.main', 
                    mb: 1, 
                }}
            >
                404
            </Typography>

           
            <Typography 
                variant="h4" 
                component="h2" 
                sx={{ 
                    fontWeight: 'bold', 
                    color: 'text.primary', 
                    mt: 2, 
                    mb: 4,
                }}
            >
                Page Not Found
            </Typography>
            
            
            <Typography 
                variant="body1" 
                sx={{ 
                    color: 'text.secondary', 
                    mb: 5,
                    maxWidth: 400 
                }}
            >
                Oops! The recipe you were looking for, or the page you clicked, doesn't seem to exist.
            </Typography>

           
            <Button
                component={Link} 
                to="/" 
                variant="contained"
                color="success" 
                size="large"
                sx={{
                    px: 3, 
                    py: 1.5, 
                    fontWeight: 'semibold',
                    boxShadow: 3,
                    '&:hover': {
                        bgcolor: 'success.dark',
                    }
                }}
            >
                Go Back to Home
            </Button>
        </Box>
    );
};

export default NotFoundPage;