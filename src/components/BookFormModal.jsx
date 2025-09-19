import { useEffect } from 'react';
import {
  Modal, Box, Typography, TextField, Button, Stack,
  FormControl, InputLabel, Select, MenuItem, FormHelperText 
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form'; 
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addBook, updateBook } from '../services/api';
import { toast } from 'react-hot-toast';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const BookFormModal = ({ open, handleClose, bookToEdit }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset, control } = useForm();

  const isEditMode = !!bookToEdit;

  useEffect(() => {
    if (isEditMode) {
      reset(bookToEdit);
    } else {
      reset({
        title: '', author: '', genre: '', publishedYear: '', status: 'Available'
      });
    }
  }, [bookToEdit, reset, isEditMode]);

  const addMutation = useMutation({
    mutationFn: addBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast.success('Book added successfully!'); 
      handleClose();
    },
    onError: (error) => {
      toast.error(`Error adding book: ${error.message}`); 
    }
  });

  const updateMutation = useMutation({
    mutationFn: updateBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast.success('Book updated successfully!'); 
      handleClose();
    },
    onError: (error) => {
      toast.error(`Error updating book: ${error.message}`); 
    }
  });

  const onSubmit = (data) => {
    const processedData = { ...data, publishedYear: Number(data.publishedYear) };
    if (isEditMode) {
      updateMutation.mutate({ ...processedData, id: bookToEdit.id });
    } else {
      addMutation.mutate(processedData);
    }
  };
  
  const isPending = addMutation.isPending || updateMutation.isPending;

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
          {isEditMode ? 'Edit Book' : 'Add New Book'}
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <TextField id="title" label="Title" {...register("title", { required: "Title is required" })} error={!!errors.title} helperText={errors.title?.message} />
            <TextField id="author" label="Author" {...register("author", { required: "Author is required" })} error={!!errors.author} helperText={errors.author?.message} />
            <TextField id="genre" label="Genre" {...register("genre", { required: "Genre is required" })} error={!!errors.genre} helperText={errors.genre?.message} />
            <TextField id="publishedYear" label="Published Year" type="number" {...register("publishedYear", { required: "Year is required" })} error={!!errors.publishedYear} helperText={errors.publishedYear?.message} />
            <Controller
              name="status"
              control={control}
              rules={{ required: "Status is required" }}
              defaultValue="Available"
              render={({ field }) => (
                <FormControl fullWidth error={!!errors.status}>
                  <InputLabel id="status-select-label">Status</InputLabel>
                  <Select
                    labelId="status-select-label"
                    id="status"
                    label="Status"
                    {...field}
                  >
                    <MenuItem value="Available">Available</MenuItem>
                    <MenuItem value="Issued">Issued</MenuItem>
                  </Select>
                  {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <Button type="submit" variant="contained" disabled={isPending}>
              {isPending ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Submit')}
            </Button>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
};

export default BookFormModal;