import React from 'react';

import { Box, Typography, Container } from '@mui/material';

const Footer = () => {
    return (
        
        <Box 
            component="footer" 
            sx={{
                bgcolor: 'grey.100', 
                borderTop: 1,       
                borderColor: 'grey.300', 
                mt: 'auto',         
                py: 2,              
                width: '100%',
            }}
        >
            
            <Container maxWidth="lg">
                <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    align="center"
                    sx={{
                        fontSize: '0.875rem'
                    }}
                >
                    &copy; {new Date().getFullYear()} Smart Recipe Generator. Technical Assessment Project.
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;