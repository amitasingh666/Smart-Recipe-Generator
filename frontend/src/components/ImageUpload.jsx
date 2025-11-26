import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

import { 
    Box, 
    Typography, 
    Button, 
    CircularProgress, 
    Alert, 
    InputLabel 
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import SendIcon from '@mui/icons-material/Send';


import LoadingSpinner from './layout/LoadingSpinner'; 

const ImageUpload = ({ onIngredientsRecognized }) => {
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [message, setMessage] = useState('');
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [file]);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        setMessage('');
        
        
        if (selectedFile) {
            onIngredientsRecognized([]); 
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return setMessage('Please select an image file first.');

        setIsUploading(true);
        setMessage('Analyzing image and classifying ingredients...');

        const formData = new FormData();
        
        formData.append('image', file); 

        try {
            
            const res = await apiClient.post('/ingredients/recognize', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            
            setMessage(res.data.msg);
            
            
            onIngredientsRecognized(res.data.recognizedIngredients); 

        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Error during AI analysis. Check server connection.';
            setMessage(errorMsg);
            console.error(error);
        } finally {
            setIsUploading(false);
        }
    };

    const messageSeverity = message.includes('Error') ? 'error' : 'success';

    return (
       
        <Box 
            component="form" 
            onSubmit={handleSubmit} 
            sx={{ 
                p: 3, 
                border: 1, 
                borderColor: 'grey.300',
                borderRadius: 2, 
                boxShadow: 2, 
                bgcolor: 'background.paper' 
            }}
        >
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 2, display: 'flex', alignItems: 'center' }}>
                <CameraAltIcon sx={{ mr: 1 }} color="success" /> Ingredient Recognition
            </Typography>
            
            
            <Box 
                sx={{
                    mb: 2,
                    height: 160,
                    border: '2px dashed',
                    borderColor: 'grey.400',
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    bgcolor: 'grey.50',
                }}
            >
                {previewUrl ? (
                    <Box component="img" src={previewUrl} alt="Ingredient Preview" sx={{ height: '100%', width: '100%', objectFit: 'cover' }} />
                ) : (
                    <Typography color="text.secondary" variant="body2">Select an image to preview</Typography>
                )}
            </Box>

           
            <Box sx={{ mb: 3 }}>
                <InputLabel htmlFor="image-upload-button" sx={{ display: 'none' }}>Upload Image</InputLabel>
                <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    color="primary"
                    disabled={isUploading}
                    startIcon={<CameraAltIcon />}
                >
                    {file ? file.name : 'Choose Image File (JPEG/PNG)'}
                    <input
                        type="file" 
                        accept="image/jpeg,image/png,image/webp" 
                        onChange={handleFileChange} 
                        hidden
                    />
                </Button>
            </Box>
            
           
            <Button 
                type="submit" 
                fullWidth
                disabled={isUploading || !file} 
                variant="contained"
                color="success"
                endIcon={<SendIcon />}
                sx={{ py: 1.5, fontWeight: 'semibold' }}
            >
                {isUploading ? <CircularProgress size={24} color="inherit" /> : 'Recognize & Generate Recipes'}
            </Button>

            
            {message && (
                <Alert severity={messageSeverity} sx={{ mt: 3, width: '100%' }}>
                    {message}
                </Alert>
            )}
        </Box>
    );
};

export default ImageUpload;