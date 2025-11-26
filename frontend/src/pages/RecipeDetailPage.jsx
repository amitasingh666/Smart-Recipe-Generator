

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../api/apiClient";

import { 
    Container, 
    Box, 
    Typography, 
    Grid, 
    Divider, 
    TextField, 
    List, 
    ListItem, 
    ListItemIcon, 
    ListItemText 
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';


import LoadingSpinner from "../components/layout/LoadingSpinner";
import RatingStars from "../components/RatingStars";
import FavoriteButton from "../components/FavoriteButton";
import MissingIngredients from "../components/MissingIngredients";
import { useAuth } from "../context/AuthContext";
import { scaleQuantity } from "../utils/scaleHelper";

const RecipeDetailPage = () => {
    const { id } = useParams();
    const { isAuthenticated } = useAuth();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [servings, setServings] = useState(null);
    const [scaledIngredients, setScaledIngredients] = useState([]);
    const [scaledNutrition, setScaledNutrition] = useState(null);

   
    const updateScaledData = useCallback((newServings, originalRecipe) => {
        

        
        const scaleFactor = newServings / originalRecipe.servings;

       
        const adjustedIngredients = originalRecipe.ingredients.map((ing) => ({
            ...ing,
            adjusted_quantity: scaleQuantity(ing.quantity_unit, scaleFactor),
        }));
        setScaledIngredients(adjustedIngredients);

        
        if (originalRecipe.calories) {
            setScaledNutrition({
                calories: Math.round(originalRecipe.calories * scaleFactor),
                protein_g: Math.round(originalRecipe.protein_g * scaleFactor),
                fat_g: Math.round(originalRecipe.fat_g * scaleFactor),
                carbs_g: Math.round(originalRecipe.carbs_g * scaleFactor),
            });
        }
    }, []);

    
    useEffect(() => {
        const fetchRecipe = async () => {
            setLoading(true);
            try {
                
                const res = await apiClient.get(`/recipes/${id}`);
                const fullRecipe = res.data;
                setRecipe(fullRecipe);

                
                setServings(fullRecipe.servings);
                updateScaledData(fullRecipe.servings, fullRecipe);
            } catch (err) {
                setError(
                    err.response?.data?.msg || "Recipe not found or connection error."
                );
            } finally {
                setLoading(false);
            }
        };
        fetchRecipe();
    }, [id, updateScaledData]);

   
    const handleServingsChange = (e) => {
        const newServings = parseInt(e.target.value) || 1;
        if (newServings > 0) {
            setServings(newServings);
            updateScaledData(newServings, recipe);
        }
    };

    if (loading) return <LoadingSpinner message="Fetching recipe details..." />;
    if (error)
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Typography color="error" align="center">Error: {error}</Typography>
            </Container>
        );
    if (!recipe) return null;

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
            <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 3 }}>
                
                
                <Typography variant="h3" component="h1" sx={{ fontWeight: 'extrabold', color: 'text.primary', mb: 1 }}>
                    {recipe.title}
                </Typography>

                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 2, mb: 3, borderBottom: 1, borderColor: 'grey.200' }}>
                    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                        <Typography variant="body1" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                            <AccessTimeIcon fontSize="small" sx={{ mr: 0.5 }} /> Time: **{recipe.cooking_time_min}** mins
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Difficulty: **{recipe.difficulty}**
                        </Typography>
                        <Typography variant="body1" color="success.main" sx={{ fontWeight: 'medium' }}>
                            {recipe.tags?.join(", ")}
                        </Typography>
                    </Box>
                    
                    {isAuthenticated && (
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <FavoriteButton recipeId={recipe.recipe_id} />
                            <RatingStars recipeId={recipe.recipe_id} />
                        </Box>
                    )}
                </Box>

                
                <Box sx={{ bgcolor: 'grey.100', p: 2, borderRadius: 1, display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Typography variant="h6" component="label" htmlFor="servings" sx={{ fontWeight: 'semibold', mr: 2 }}>
                        Adjust Servings:
                    </Typography>
                    <TextField
                        type="number"
                        id="servings"
                        value={servings || ''}
                        onChange={handleServingsChange}
                        inputProps={{ min: 1, max: 20, style: { textAlign: 'center' } }}
                        size="small"
                        sx={{ width: 80 }}
                    />
                </Box>

               
                <Grid container spacing={4}>
                    
                    <Grid item xs={12} md={6}>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'success.dark' }}>
                            Ingredients ({servings} Servings)
                        </Typography>
                        <List dense>
                            {scaledIngredients.map((ing, index) => (
                                <ListItem key={index} disablePadding>
                                    <ListItemIcon sx={{ minWidth: 30 }}>
                                        <RestaurantMenuIcon fontSize="small" color="success" />
                                    </ListItemIcon>
                                    <ListItemText primary={
                                        <Typography variant="body1" color="text.primary">
                                            **{ing.adjusted_quantity}** of {ing.name}
                                        </Typography>
                                    } />
                                </ListItem>
                            ))}
                        </List>
                        
                        
                    </Grid>

                   
                    <Grid item xs={12} md={6}>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'success.dark' }}>
                            Nutritional Info (Scaled)
                        </Typography>
                        {scaledNutrition ? (
                            <Box sx={{ p: 2, bgcolor: 'warning.light', borderRadius: 1, border: 1, borderColor: 'warning.main' }}>
                                <Typography variant="body1">Calories: **{scaledNutrition.calories}** kcal</Typography>
                                <Typography variant="body1">Protein: **{scaledNutrition.protein_g}** g</Typography>
                                <Typography variant="body1">Fat: **{scaledNutrition.fat_g}** g</Typography>
                                <Typography variant="body1">Carbs: **{scaledNutrition.carbs_g}** g</Typography>
                                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                                    Based on {recipe.servings} original servings.
                                </Typography>
                            </Box>
                        ) : (
                            <Typography variant="body2" color="text.secondary">Nutritional information not available.</Typography>
                        )}
                    </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, color: 'text.primary' }}>Instructions</Typography>
                    <List component="ol" sx={{ listStyleType: 'decimal', pl: 4 }}>
                        {recipe.steps.split(". ").map((step, index) => (
                            step.trim() && (
                                <ListItem key={index} sx={{ display: 'list-item', pb: 1 }} disablePadding>
                                    <ListItemText primary={
                                        <Typography variant="body1" color="text.primary">
                                            **Step {index + 1}:** {step.trim()}
                                        </Typography>
                                    } />
                                </ListItem>
                            )
                        ))}
                    </List>
                </Box>
            </Box>
        </Container>
    );
};

export default RecipeDetailPage;