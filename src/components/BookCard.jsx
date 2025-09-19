import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Typography,
  Chip,
} from '@mui/material';

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out',
        '&:hover': {
          transform: 'scale(1.05)',
        },
      }}
    >
      <CardMedia
        component="img"
        sx={{ aspectRatio: '2/3' }}
        image={book.imageUrl}
        alt={book.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="h2" noWrap>
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {book.author}
        </Typography>
        <Chip
          label={book.status}
          color={book.status === 'Available' ? 'success' : 'warning'}
          size="small"
        />
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => onEdit(book)}>Edit</Button>
        <Button size="small" color="error" onClick={() => onDelete(book)}>Delete</Button>
      </CardActions>
    </Card>
  );
};

export default BookCard;