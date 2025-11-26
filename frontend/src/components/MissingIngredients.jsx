import React, { useState } from 'react';
import apiClient from '../api/apiClient';

import { 
    Box, 
    Typography, 
    Button, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    List, 
    ListItem, 
    ListItemText, 
    Alert 
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';


import LoadingSpinner from './layout/LoadingSpinner'; 

const MissingIngredients = ({ missingIngredientsList }) => {
    const [selectedIngredient, setSelectedIngredient] = useState(null);
    const [substitutions, setSubstitutions] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    
    if (!missingIngredientsList || missingIngredientsList.length === 0) {
        return (
            <Alert 
                icon={<CheckCircleIcon fontSize="inherit" />} 
                severity="success" 
                variant="filled"
                sx={{ mt: 3, boxShadow: 2 }}
            >
                🎉 **Success!** You have all the ingredients needed for this recipe.
            </Alert>
        );
    }

    const fetchSubstitutions = async (ingredientName) => {
        setSelectedIngredient(ingredientName);
        setSubstitutions(null);
        setLoading(true);
        setError(null);

        try {
            
            const res = await apiClient.get(
                `/ingredients/substitute?missingIngredient=${ingredientName}`
            );

            setSubstitutions(res.data.substitutions);
        } catch (err) {
            setError(
                err.response?.data?.msg ||
                `Failed to fetch substitutions for ${ingredientName}.`
            );
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => {
        setSelectedIngredient(null);
        setSubstitutions(null);
    };

    return (
        <Box sx={{ mt: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'error.main', mb: 2, display: 'flex', alignItems: 'center' }}>
                <WarningIcon sx={{ mr: 1 }} /> Missing Ingredients ({missingIngredientsList.length})
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                Click on any missing item below to see suggested substitution options.
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {missingIngredientsList.map((ingredient, index) => (
                    <Button
                        key={index}
                        onClick={() => fetchSubstitutions(ingredient)}
                        variant="contained"
                        size="small"
                        color="error"
                        sx={{ 
                            borderRadius: 5, 
                            bgcolor: 'error.light',
                            color: 'error.dark',
                            '&:hover': { bgcolor: 'error.200' },
                            boxShadow: 0,
                            fontWeight: 'medium'
                        }}
                    >
                        {ingredient}
                    </Button>
                ))}
            </Box>

            
            <Dialog 
                open={!!selectedIngredient} 
                onClose={closeModal} 
                maxWidth="sm" 
                fullWidth
            >
                <DialogTitle sx={{ m: 0, p: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Substitutions for: {selectedIngredient}
                    </Typography>
                    <Button
                        onClick={closeModal}
                        sx={{ position: 'absolute', right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                    >
                        <CloseIcon />
                    </Button>
                </DialogTitle>
                
                <DialogContent dividers>
                    {loading && <LoadingSpinner message="Searching substitutions..." />}
                    {error && <Alert severity="error">{error}</Alert>}

                    {substitutions && (
                        <List disablePadding>
                            {substitutions.map((sub, idx) => (
                                <ListItem key={idx} sx={{ bgcolor: 'info.lighter', borderRadius: 1, mb: 1, border: 1, borderColor: 'info.main' }}>
                                    <ListItemText primary={
                                        <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'info.dark' }}>
                                            {sub.name}
                                        </Typography>
                                    } secondary={
                                        <>
                                            <Typography component="span" variant="body2" color="text.primary">
                                                **Ratio:** {sub.ratio} | 
                                            </Typography>
                                            <Typography component="span" variant="body2" color="text.secondary">
                                                **Notes:** {sub.notes}
                                            </Typography>
                                        </>
                                    } />
                                </ListItem>
                            ))}
                        </List>
                    )}

                    {!loading && substitutions?.length === 0 && (
                        <Typography color="text.secondary" sx={{ p: 2 }}>No specific substitutions found.</Typography>
                    )}
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default MissingIngredients;