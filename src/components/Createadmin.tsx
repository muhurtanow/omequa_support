import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

const Createadmin = ({
  openAdminDialog,
  setOpenAdminDialog,
  handleAdminConfirm,
  transactionId,
  setTransactionId,
  transactionError,
}: any) => {
  return (
    <Dialog open={openAdminDialog} onClose={() => setOpenAdminDialog(false)}>
      <DialogTitle>Make User Admin</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Transaction ID"
          value={transactionId}
          error={!!transactionError}
          helperText={transactionError}
          onChange={(e) => setTransactionId(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpenAdminDialog(false)}>Cancel</Button>
        <Button variant="contained" onClick={handleAdminConfirm}>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Createadmin;
