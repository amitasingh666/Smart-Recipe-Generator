import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { 
    Box, 
    TextField, 
    Button 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = () => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const searchTerm = query.trim();

        if (searchTerm) {
            
            navigate(`/search?q=${searchTerm}`);
            setQuery("");
        }
    };

    return (
        <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                maxWidth: 400, 
            }}
        >
            <TextField
                type="text"
                fullWidth
                size="small"
                variant="outlined"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipes by name or ingredient..."
                aria-label="Search recipes"
                sx={{
                    
                    '& .MuiOutlinedInput-root': {
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0,
                        backgroundColor: 'white',
                    },
                }}
            />
            
            
            <Button
                type="submit"
                variant="contained"
                color="primary"
                startIcon={<SearchIcon />}
                sx={{
                    px: 2, 
                    py: 1.1, 
                    height: '40px', 
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                    fontWeight: 'medium',
                    boxShadow: 'none',
                }}
            >
                Search
            </Button>
        </Box>
    );
};

export default SearchBar;