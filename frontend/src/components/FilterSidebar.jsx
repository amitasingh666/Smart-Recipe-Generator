import React from 'react';

import { 
    Box, 
    Typography, 
    TextField, 
    Button, 
    FormControl, 
    FormLabel, 
    RadioGroup, 
    FormControlLabel, 
    Radio, 
    Divider 
} from '@mui/material';

const FilterSidebar = ({ filters, onFilterChange, onSubmit }) => {

    const difficulties = ['Easy', 'Medium', 'Hard'];
    const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Low-Carb']; 

    const handleFilterSubmit = (e) => {
        if (e) e.preventDefault();
        onSubmit(); 
    };

    return (
        
        <Box 
            component="form" 
            onSubmit={handleFilterSubmit} 
            sx={{ 
                p: 3, 
                border: 1, 
                borderColor: 'grey.300',
                borderRadius: 2, 
                boxShadow: 2, 
                bgcolor: 'background.paper' 
            }}
        >
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 2 }}>
                Recipe Filters
            </Typography>
            
            
            <Box sx={{ mb: 3, pb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: 'semibold', mb: 1 }}>
                    Max Cooking Time (mins)
                </Typography>
                <TextField
                    type="number"
                    id="maxTime"
                    name="maxTime"
                    fullWidth
                    size="small"
                    value={filters.maxTime}
                    onChange={(e) => onFilterChange('maxTime', e.target.value)}
                    placeholder="e.g., 45"
                    inputProps={{ min: 1 }}
                    color="primary"
                />
            </Box>
            <Divider sx={{ mb: 3 }} />

            
            <Box sx={{ mb: 3, pb: 2 }}>
                <FormControl component="fieldset" fullWidth>
                    <FormLabel component="legend" sx={{ fontWeight: 'semibold', color: 'text.primary', mb: 1 }}>
                        Difficulty
                    </FormLabel>
                    <RadioGroup
                        name="difficulty"
                        value={filters.difficulty}
                        onChange={(e) => onFilterChange('difficulty', e.target.value)}
                    >
                        {difficulties.map(diff => (
                            <FormControlLabel 
                                key={diff} 
                                value={diff} 
                                control={<Radio size="small" color="success" />} 
                                label={<Typography variant="body2">{diff}</Typography>} 
                            />
                        ))}
                        <FormControlLabel 
                            value="" 
                            control={<Radio size="small" color="success" />} 
                            label={<Typography variant="body2" sx={{ fontStyle: 'italic' }}>Any Difficulty</Typography>} 
                        />
                    </RadioGroup>
                </FormControl>
            </Box>
            <Divider sx={{ mb: 3 }} />


            
            <Box sx={{ mb: 3 }}>
                <FormControl component="fieldset" fullWidth>
                    <FormLabel component="legend" sx={{ fontWeight: 'semibold', color: 'text.primary', mb: 1 }}>
                        Dietary Preferences
                    </FormLabel>
                    <RadioGroup
                        name="dietary"
                        value={filters.dietary}
                        onChange={(e) => onFilterChange('dietary', e.target.value)}
                    >
                        {dietaryOptions.map(diet => (
                            <FormControlLabel 
                                key={diet} 
                                value={diet} 
                                control={<Radio size="small" color="success" />} 
                                label={<Typography variant="body2">{diet}</Typography>} 
                            />
                        ))}
                        <FormControlLabel 
                            value="" 
                            control={<Radio size="small" color="success" />} 
                            label={<Typography variant="body2" sx={{ fontStyle: 'italic' }}>No Restriction</Typography>} 
                        />
                    </RadioGroup>
                </FormControl>
            </Box>
            
           
            <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary" 
                sx={{ py: 1, mt: 2 }}
            >
                Apply Filters
            </Button>
        </Box>
    );
};

export default FilterSidebar;