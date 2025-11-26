
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import apiClient from "../api/apiClient";


import { 
    Container, 
    Box, 
    Typography, 
    Grid, 
    Alert 
} from '@mui/material';


import RecipeCard from "../components/RecipeCard";
import LoadingSpinner from "../components/layout/LoadingSpinner";


const ProfilePage = () => {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState([]);
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;

            try {
                
                const favoritesRes = await apiClient.get("/users/favorites");
                setFavorites(favoritesRes.data);

             
                const suggestionsRes = await apiClient.get("/users/suggestions");
                
                
                setSuggestions(
                    suggestionsRes.data.suggestedRecipes || suggestionsRes.data
                );
            } catch (err) {
                console.error("Error fetching profile data:", err);
                setError("Failed to load user data or suggestions.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    if (loading) return <LoadingSpinner message="Loading your profile data..." />;
    
    
    if (error) 
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Container>
        );

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
           
            <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 4 }}>
                Welcome, {user?.username}!
            </Typography>

           

            
            <Box sx={{ mb: 6 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'semibold', mb: 3, color: 'success.main' }}>
                    Personalized Suggestions 
                </Typography>
                
                {suggestions.length > 0 ? (
                    
                    <Grid container spacing={3}>
                        {suggestions.map((recipe) => (
                            <Grid item xs={12} sm={6} key={recipe.recipe_id}>
                                <RecipeCard
                                    recipe={recipe}
                                    isSuggestion={true}
                                />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Typography variant="body1" color="text.secondary">
                        No suggestions yet. Try rating some recipes!
                    </Typography>
                )}
            </Box>

            
            <Box>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'semibold', mb: 3, color: 'success.main' }}>
                    Your Saved Favorites 
                </Typography>
                
                {favorites.length > 0 ? (
                    
                    <Grid container spacing={3}>
                        {favorites.map((recipe) => (
                            <Grid item xs={12} sm={6} key={recipe.recipe_id}>
                                <RecipeCard recipe={recipe} />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Typography variant="body1" color="text.secondary">
                        You haven't saved any recipes yet.
                    </Typography>
                )}
            </Box>
        </Container>
    );
};

export default ProfilePage;