import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


import { 
    Box, 
    Typography, 
    TextField, 
    Button 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ListAltIcon from '@mui/icons-material/ListAlt';

const IngredientInput = ({ ingredients, setIngredients, onSubmit }) => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

   
    const handleRecipeSubmit = (e) => {
        
        onSubmit(e);
    };

    
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const query = searchTerm.trim();
        if (query) {
            
            navigate(`/search?q=${query}`);
            setSearchTerm("");
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            
           
            <Box
                component="form"
                onSubmit={handleSearchSubmit}
                sx={{ 
                    p: 3, 
                    border: 1, 
                    borderColor: 'grey.300',
                    borderRadius: 2, 
                    boxShadow: 2, 
                    bgcolor: 'grey.50' 
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 'semibold', mb: 2, display: 'flex', alignItems: 'center' }}>
                    <SearchIcon sx={{ mr: 1 }} color="primary" /> Search Recipes
                </Typography>
                
                <TextField
                    type="text"
                    fullWidth
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, cuisine, or ingredient keyword..."
                    variant="outlined"
                    sx={{ mb: 1.5 }}
                />
                
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    sx={{ py: 1 }}
                    startIcon={<SearchIcon />}
                >
                    Search
                </Button>
            </Box>

           
            <Box
                component="form"
                onSubmit={handleRecipeSubmit}
                sx={{ 
                    p: 3, 
                    border: 1, 
                    borderColor: 'grey.300',
                    borderRadius: 2, 
                    boxShadow: 2, 
                    bgcolor: 'background.paper' 
                }}
            >
                <Typography variant="h6" sx={{ fontWeight: 'semibold', mb: 2, display: 'flex', alignItems: 'center' }}>
                    <ListAltIcon sx={{ mr: 1 }} color="success" /> Your Available Ingredients
                </Typography>
                
                <TextField
                    multiline
                    fullWidth
                    rows={3}
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="Enter ingredients separated by commas (e.g., tomato, chicken, flour)"
                    variant="outlined"
                    color="success"
                    sx={{ mb: 1 }}
                />

                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block' }}>
                    Tip: Use precise, normalized names for best results.
                </Typography>

                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="success"
                    sx={{ py: 1.5, mt: 2 }}
                >
                    Generate Recipes from List
                </Button>
            </Box>
        </Box>
    );
};

export default IngredientInput;