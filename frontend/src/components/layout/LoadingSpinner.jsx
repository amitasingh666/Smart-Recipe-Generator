import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const LoadingSpinner = ({ message = "Loading data..." }) => {
    return (
        
        <Box 
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3, 
                bgcolor: 'grey.50', 
                borderRadius: 1,    
                border: 1,
                borderColor: 'grey.200', 
                width: '100%',
                minHeight: '100px', 
            }}
        >
            
            <CircularProgress 
                size={32} 
                color="success" 
                sx={{ mb: 1.5 }} 
            />
            
            
            <Typography 
                variant="body1" 
                color="text.secondary" 
                sx={{ fontWeight: 'medium' }}
            >
                {message}
            </Typography>
        </Box>
    );
};

export default LoadingSpinner;