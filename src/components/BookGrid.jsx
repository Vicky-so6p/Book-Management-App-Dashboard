import Grid from '@mui/material/Grid';
import BookCard from './BookCard';

const BookGrid = ({ books, onEdit, onDelete }) => {
  return (
    <Grid container spacing={4}>
      {books.map((book) => (
        <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 2}}>
          <BookCard
            book={book}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default BookGrid;