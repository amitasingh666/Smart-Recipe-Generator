import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import SearchBar from '../SearchBar'; 



import { 
    AppBar, 
    Toolbar, 
    Typography, 
    Button, 
    Box,
    useMediaQuery,
    useTheme
} from '@mui/material';

const Header = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const theme = useTheme();
    
    const isDesktop = useMediaQuery(theme.breakpoints.up('md')); 

    return (
        <AppBar position="static" color="default" elevation={1}>
            <Toolbar sx={{ justifyContent: 'space-between', maxWidth: 'lg', mx: 'auto', width: '100%' }}>
                
                
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        textDecoration: 'none',
                        fontWeight: 'extrabold',
                        color: 'green.600', 
                        display: { xs: 'none', sm: 'block' } 
                    }}
                >
                    Smart Recipe Generator
                </Typography>

                
                {isDesktop && (
                    <Box sx={{ flexGrow: 1, mx: 4 }}>
                        <SearchBar />
                    </Box>
                )}
               

                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                   
                    <Button component={RouterLink} to="/" color="inherit" sx={{ color: 'text.secondary' }}>
                        Home
                    </Button>
                    
                    {isAuthenticated ? (
                        <>
                            
                            <Button 
                                component={RouterLink} 
                                to="/profile" 
                                color="inherit" 
                                sx={{ color: 'text.secondary' }}
                            >
                                Profile ({user?.username})
                            </Button>
                            
                           
                            <Button 
                                onClick={logout} 
                                variant="contained" 
                                color="error" 
                                sx={{ ml: 1 }}
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        
                        <Button 
                            component={RouterLink} 
                            to="/auth" 
                            variant="contained" 
                            color="success"
                        >
                            Login / Register
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;