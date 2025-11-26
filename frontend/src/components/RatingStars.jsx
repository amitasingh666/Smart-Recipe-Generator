
import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';
import { useAuth } from '../context/AuthContext';


import { 
    Box, 
    Typography, 
    Rating, 
    CircularProgress 
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const RatingStars = ({ recipeId }) => {
    const { isAuthenticated } = useAuth();
    
    const [currentRating, setCurrentRating] = useState(0); 
    
    const [averageRating, setAverageRating] = useState(null); 
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [ratingValue, setRatingValue] = useState(0); 

    
    const fetchInitialRating = useCallback(async () => {
       
        try {
           
            const initialGlobalAvg = 3.8;
            const initialUserRating = isAuthenticated ? 4 : 0; 
            
            setAverageRating(initialGlobalAvg);
            setCurrentRating(initialUserRating);
            setRatingValue(initialUserRating || 0);
        } catch (error) {
            console.error("Failed to fetch initial ratings:", error);
            setAverageRating(3.8); 
        }
    }, [recipeId, isAuthenticated]);


    useEffect(() => {
        fetchInitialRating();
    }, [fetchInitialRating]);

    const handleRatingSubmit = async (newValue) => {
        if (!isAuthenticated) {
            setMessage('Please log in to submit a rating.');
            return;
        }
        if (newValue === null) return; 

        setIsSubmitting(true);
        setMessage('');

        try {
            
            const res = await apiClient.post(`/recipes/${recipeId}/rate`, { rating: newValue });
            
            
            setAverageRating(parseFloat(res.data.newAverageRating));
            setCurrentRating(newValue);
            setRatingValue(newValue);
            setMessage('Rating submitted successfully!');

        } catch (error) {
            console.error("Rating submission error:", error);
            setMessage(error.response?.data?.msg || 'Failed to submit rating.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            <Box sx={{ mb: 1.5, textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                    {averageRating !== null ? averageRating.toFixed(1) : '—'}
                </Typography>
                <Typography variant="caption" color="text.secondary">Global Avg</Typography>
            </Box>

            
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                <Rating
                    name="simple-controlled"
                    value={ratingValue}
                    precision={1}
                    size="large"
                    readOnly={!isAuthenticated || isSubmitting}
                    onChange={(event, newValue) => {
                        setRatingValue(newValue);
                        handleRatingSubmit(newValue);
                    }}
                    emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                    sx={{ color: 'gold' }}
                />
                {isSubmitting && (
                    <CircularProgress
                        size={24}
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            marginTop: '-12px',
                            marginLeft: '-12px',
                            color: 'success.main'
                        }}
                    />
                )}
            </Box>
            
            {message && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, fontStyle: 'italic' }}>
                    {message}
                </Typography>
            )}
        </Box>
    );
};

export default RatingStars;