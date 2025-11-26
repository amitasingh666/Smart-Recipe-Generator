import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import apiClient from "../api/apiClient";


import { 
    Container, 
    Box, 
    Typography, 
    Alert, 
    Divider 
} from '@mui/material';


import RecipeCard from "../components/RecipeCard";
import LoadingSpinner from "../components/layout/LoadingSpinner";

const SearchPage = () => {
    
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (query) {
            fetchSearchResults(query);
        } else {
            setRecipes([]);
            setError(null);
        }
    }, [query]);

    const fetchSearchResults = async (searchTerm) => {
        setLoading(true);
        setError(null);

       
        try {
            
            const res = await apiClient.get(
                `/recipes/search/ingredients?ingredients=${searchTerm}`
            );

            setRecipes(res.data.recipes || []);

            if (res.data.recipes && res.data.recipes.length === 0) {
                setError(`No recipes found matching all ingredients: "${searchTerm}"`);
            }
        } catch (err) {
            setError(
                err.response?.data?.msg ||
                `Failed to perform search for "${searchTerm}".`
            );
            setRecipes([]);
        } finally {
            setLoading(false);
        }
    };

    const displayQuery = query
        .split(",")
        .map((s) => s.trim())
        .join(", ");

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                
                
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                    Search Results:{" "}
                    {displayQuery ? `"${displayQuery}"` : "Please enter a search query."}
                </Typography>

               
                <Box sx={{ pb: 2 }}>
                    <Typography variant="body1" color="text.secondary">
                        Found **{recipes.length}** matching recipes.
                        {query && (
                            <Typography component="span" variant="caption" sx={{ ml: 1, fontStyle: 'italic' }}>
                                (Currently performs an exact match search for the ingredient list.)
                            </Typography>
                        )}
                    </Typography>
                    <Divider sx={{ mt: 1 }} />
                </Box>

                
                {loading && (
                    <LoadingSpinner
                        message={`Searching for recipes matching "${displayQuery}"...`}
                    />
                )}
                {error && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {!loading && recipes.length > 0
                        ? recipes.map((recipe) => (
                              
                              <RecipeCard key={recipe.recipe_id} recipe={recipe} />
                          ))
                        : !loading &&
                          !error &&
                          query && (
                            <Typography variant="body1" color="text.secondary" sx={{ p: 2, border: 1, borderColor: 'grey.300', borderRadius: 1 }}>
                                Try broadening your search terms or using fewer ingredients.
                            </Typography>
                          )}
                </Box>
            </Box>
        </Container>
    );
};

export default SearchPage;