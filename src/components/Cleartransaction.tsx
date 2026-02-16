import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

const Cleartransaction = ({openTransactionDialog, setOpenTransactionDialog, handleClearTransactions}: any) => {
  return (
    <Dialog open={openTransactionDialog} onClose={() => setOpenTransactionDialog(false)}>
        <DialogTitle>Clear Transactions</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will remove all transaction history for this user.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenTransactionDialog(false)}>Cancel</Button>
          <Button color="warning" variant="contained" onClick={handleClearTransactions}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
  )
}

export default Cleartransaction