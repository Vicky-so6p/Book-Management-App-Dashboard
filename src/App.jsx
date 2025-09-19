import { useState, useMemo } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Box,
  Typography,
  CircularProgress,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Button,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getBooks, deleteBook } from './services/api';
import BookTable from './components/BookTable';
import BookGrid from './components/BookGrid';
import BookFormModal from './components/BookFormModal';
import { lightAcademiaTheme, darkAcademiaTheme } from './theme';
import { Toaster, toast } from 'react-hot-toast';

function App() {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState('light');
  const [view, setView] = useState('grid');
  const { data: books, isLoading, isError, error } = useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
  });

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  const theme = useMemo(() => (mode === 'light' ? lightAcademiaTheme : darkAcademiaTheme), [mode]);

  const handleViewChange = (event, nextView) => {
    if (nextView !== null) {
      setView(nextView);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const deleteMutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast.success('Book deleted successfully!');
    },
    onError: (error) => {
      toast.error(`Error deleting book: ${error.message}`);
    }
  });

  const handleOpenModal = () => {
    setEditingBook(null);
    setModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setEditingBook(null);
    setModalOpen(false);
  };
  
  const handleEditClick = (book) => {
    setEditingBook(book);
    setModalOpen(true);
  };

  const handleDelete = (book) => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      deleteMutation.mutate(book.id);
    }
  };

  const filteredBooks = useMemo(() => {
    if (!books) return [];
    return books.filter((book) => {
      const searchMatch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const genreMatch = genreFilter ? book.genre === genreFilter : true;
      const statusMatch = statusFilter ? book.status === statusFilter : true;
      return searchMatch && genreMatch && statusMatch;
    });
  }, [books, searchQuery, genreFilter, statusFilter]);

  // ** CHANGE IS HERE **
  // This creates a dynamic list of unique genres from your books data
  const genres = useMemo(() => {
    if (!books) return [];
    const allGenres = books.map(book => book.genre);
    return [...new Set(allGenres)]; // Creates an array of unique genres
  }, [books]);

  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-center" />
      <CssBaseline />
      <Container maxWidth={false}>
        <Box sx={{ my: 4, px: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
            <Typography variant="h4" component="h1">Book Management</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <ToggleButtonGroup value={view} exclusive onChange={handleViewChange} aria-label="view toggle">
                <ToggleButton value="grid" aria-label="grid view"><ViewModuleIcon /></ToggleButton>
                <ToggleButton value="table" aria-label="table view"><ViewListIcon /></ToggleButton>
              </ToggleButtonGroup>
              <IconButton sx={{ ml: 1 }} onClick={toggleColorMode} color="inherit">
                {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
              <Button variant="contained" onClick={handleOpenModal}>
                Add New Book
              </Button>
            </Stack>
          </Stack>

          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Search by Title or Author"
                variant="outlined"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel id="genre-filter-label">Genre</InputLabel>
                <Select
                  labelId="genre-filter-label"
                  value={genreFilter}
                  label="Genre"
                  onChange={(e) => setGenreFilter(e.target.value)}
                >
                  <MenuItem value=""><em>All</em></MenuItem>
                  {/* ** AND CHANGE IS HERE ** */}
                  {/* This now maps over the dynamic list */}
                  {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>{genre}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value=""><em>All</em></MenuItem>
                  <MenuItem value="Available">Available</MenuItem>
                  <MenuItem value="Issued">Issued</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {isLoading && <CircularProgress />}
          {isError && <Typography color="error">Error fetching data: {error.message}</Typography>}
          
          {books && (
            view === 'grid' ? (
              <BookGrid books={filteredBooks} onEdit={handleEditClick} onDelete={handleDelete} />
            ) : (
              <BookTable books={filteredBooks} onEdit={handleEditClick} onDelete={handleDelete} />
            )
          )}
        </Box>
        
        <BookFormModal
          open={modalOpen}
          handleClose={handleCloseModal}
          bookToEdit={editingBook}
        />

      </Container>
    </ThemeProvider>
  );
}

export default App;
