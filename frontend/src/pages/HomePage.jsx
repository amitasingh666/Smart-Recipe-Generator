import React, { useState } from "react";
import apiClient from "../api/apiClient";


import { Container, Grid, Box, Typography, Alert } from "@mui/material";


import ImageUpload from "../components/ImageUpload";
import RecipeCard from "../components/RecipeCard";
import FilterSidebar from "../components/FilterSidebar";
import LoadingSpinner from "../components/layout/LoadingSpinner";
import IngredientInput from "../components/IngredientInput";

const HomePage = () => {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    difficulty: "",
    maxTime: "",
    dietary: "",
  });

  const handleIngredientsUpdate = (newIngredients) => {
    const currentIngredients = ingredients
      .split(",")
      .map((i) => i.trim())
      .filter((i) => i);

   
    const mergedIngredients = Array.from(
      newIngredients.reduce((set, ing) => {
        set.add(ing);
        return set;
      }, new Set(currentIngredients))
    ).join(", ");

    setIngredients(mergedIngredients);
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const fetchRecipes = async (e) => {
    if (e) e.preventDefault();

    if (!ingredients.trim()) {
      setError("Please enter or upload at least one ingredient.");
      return;
    }

    setLoading(true);
    setError(null);

   
    const params = new URLSearchParams({
      ingredients: ingredients,
      difficulty: filters.difficulty,
      time: filters.maxTime,
      dietary: filters.dietary,
    }).toString();

    try {
      
      const res = await apiClient.post("/recipes/suggest", {
        ingredients: ingredients.split(",").map((i) => i.trim()),
        difficulty: filters.difficulty,
        dietary: filters.dietary,
        time: filters.maxTime,
      });

      setRecipes(res.data);

      if (res.data.length === 0) {
        setError("No recipes matched your available ingredients and filters.");
      }
    } catch (err) {
      setError(
        err.response?.data?.msg ||
          "Failed to fetch suggestions. Server might be down."
      );
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
  
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={4}>
      
        <Grid item xs={12} md={4}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          
            <ImageUpload onIngredientsRecognized={handleIngredientsUpdate} />

            
            <IngredientInput
              ingredients={ingredients}
              setIngredients={setIngredients}
              onSubmit={fetchRecipes}
            />

            
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onSubmit={fetchRecipes}
            />
          </Box>
        </Grid>

        
        <Grid item xs={12} md={8}>
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: "bold", mb: 3 }}
          >
            Suggested Recipes
            {recipes.length > 0 && ` (${recipes.length})`}
          </Typography>

          {loading && (
            <LoadingSpinner message="Running matching algorithm..." />
          )}

          {error && (
            
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {!loading && recipes.length > 0
              ? recipes.map((recipe) => (
                  
                  <RecipeCard key={recipe.recipe_id} recipe={recipe} />
                ))
              : !loading &&
                !error && (
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ p: 2 }}
                  >
                    Start by entering ingredients above!
                  </Typography>
                )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HomePage;
