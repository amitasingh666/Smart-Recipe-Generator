
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';


import { 
    Card, 
    CardContent, 
    Typography, 
    Button, 
    Box, 
    Chip 
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import HandymanIcon from '@mui/icons-material/Handyman';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RecipeCard = ({ recipe }) => {
    const { 
        recipe_id, 
        title, 
        cooking_time_min, 
        difficulty, 
        match_score, 
        missing_ingredients,
        average_rating
    } = recipe;

    const formattedScore = match_score ? (match_score * 100).toFixed(0) : null;
    const ratingDisplay = average_rating ? parseFloat(average_rating).toFixed(1) : '—';
    
   
    let scoreColor, scoreBgColor;
    if (formattedScore >= 80) {
        scoreColor = 'success';
        scoreBgColor = '#d9f7d9'; 
    } else if (formattedScore >= 50) {
        scoreColor = 'warning';
        scoreBgColor = '#fffbe5'; 
    } else {
        scoreColor = 'error';
        scoreBgColor = '#fde6e6'; 
    }

    return (
        
        <Card 
            sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                boxShadow: 3, 
                transition: '0.3s', 
                '&:hover': { boxShadow: 6 } 
            }}
        >
            <CardContent sx={{ flexGrow: 1, p: 3, '&:last-child': { pb: 3 } }}>
                
                
                <Typography 
                    variant="h5" 
                    component={RouterLink} 
                    to={`/recipe/${recipe_id}`}
                    sx={{ 
                        fontWeight: 'bold', 
                        color: 'primary.main', 
                        textDecoration: 'none',
                        '&:hover': { color: 'primary.dark' }
                    }}
                >
                    {title}
                </Typography>
                
                
                <Box sx={{ mt: 1, display: 'flex', gap: 3, color: 'text.secondary', fontSize: '0.9rem' }}>
                    <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTimeIcon sx={{ mr: 0.5, fontSize: '1rem' }} /> 
                        {cooking_time_min} mins
                    </Box>
                    <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                        <HandymanIcon sx={{ mr: 0.5, fontSize: '1rem' }} /> 
                        {difficulty}
                    </Box>
                    <Box component="span" sx={{ display: 'flex', alignItems: 'center' }}>
                        <StarIcon sx={{ mr: 0.5, fontSize: '1rem', color: 'gold' }} /> 
                        {ratingDisplay} Avg Rating
                    </Box>
                </Box>

                
                {formattedScore !== null && (
                    <Box sx={{ mt: 2 }}>
                        <Chip
                            label={`${formattedScore}% Matched`}
                            color={scoreColor}
                            size="small"
                            sx={{ fontWeight: 'semibold', bgcolor: scoreBgColor }}
                        />
                        
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            {missing_ingredients > 0 
                                ? (
                                    <>
                                        <HandymanIcon fontSize="small" sx={{ mr: 0.5, color: 'error.main' }} />
                                        You're missing **{missing_ingredients}** key ingredients.
                                    </>
                                )
                                : (
                                    <>
                                        <CheckCircleIcon fontSize="small" sx={{ mr: 0.5, color: 'success.main' }} />
                                        You have all the required ingredients!
                                    </>
                                )}
                        </Typography>
                    </Box>
                )}
            </CardContent>
            
            
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
                <Button
                    component={RouterLink}
                    to={`/recipe/${recipe_id}`}
                    variant="contained"
                    color="success"
                    size="large"
                    sx={{ fontWeight: 'semibold' }}
                >
                    View Recipe
                </Button>
            </Box>
        </Card>
    );
};

export default RecipeCard;