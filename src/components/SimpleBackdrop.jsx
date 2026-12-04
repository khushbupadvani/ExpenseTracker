import { Backdrop, CircularProgress } from '@mui/material'


function SimpleBackdrop({ open, className = "" }) {
  return (
    <Backdrop
        className={className}
        open={open}
        sx={{color: "#fff", zIndex: 9999}}
    >
        <CircularProgress color="inherit" aria-label="Loading" />
    </Backdrop>
  );
}

export default SimpleBackdrop

