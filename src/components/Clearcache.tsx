import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

const Clearcache = ({openCacheDialog, setOpenCacheDialog, handleClearCache}: any) => {
  return (
          <Dialog open={openCacheDialog} onClose={() => setOpenCacheDialog(false)}>
        <DialogTitle>Clear User Cache</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will clear cached data and force fresh login.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCacheDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleClearCache}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
  )
}

export default Clearcache