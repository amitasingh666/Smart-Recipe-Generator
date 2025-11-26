import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { useAuth } from '../context/AuthContext';


import { Button, CircularProgress, Box, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite'; 
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'; 

const FavoriteButton = ({ recipeId }) => {
    const { isAuthenticated } = useAuth();
    const [isFavorited, setIsFavorited] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => setMessage(''), 3000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    const handleToggleFavorite = async () => {
        if (!isAuthenticated) {
            setMessage('Please log in to save recipes.');
            return;
        }

        setIsLoading(true);
        setMessage('');

        try {
            
            const res = await apiClient.post(`/users/favorites/${recipeId}`);
            
            const newStatus = res.data.msg.includes('added');
            setIsFavorited(newStatus);
            
            setMessage(newStatus ? 'Recipe saved to favorites!' : 'Recipe removed.');

        } catch (error) {
            console.error("Favorite toggle error:", error);
            setMessage(error.response?.data?.msg || 'Failed to update favorites.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isAuthenticated) {
        return null; 
    }

    return (
        
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Button
                onClick={handleToggleFavorite}
                disabled={isLoading}
                
                variant={isFavorited ? 'contained' : 'outlined'}
                color={isFavorited ? 'error' : 'secondary'}
                size="medium"
                startIcon={isFavorited ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                sx={{
                    px: 3, 
                    py: 1, 
                    fontWeight: 'semibold',
                    minWidth: 150, 
                }}
            >
                {isLoading ? (
                    <CircularProgress size={20} color="inherit" />
                ) : isFavorited ? (
                    'Saved'
                ) : (
                    'Save Recipe'
                )}
            </Button>
            
            {message && (
                <Typography 
                    variant="caption" 
                    color="text.secondary" 
                    sx={{ mt: 0.5, fontStyle: 'italic' }}
                >
                    {message}
                </Typography>
            )}
        </Box>
    );
};

export default FavoriteButton;