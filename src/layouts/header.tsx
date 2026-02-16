import { AppBar, Toolbar, Typography } from "@mui/material";

function Header() {
  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar>
        <Typography className="text-lg font-semibold">
          Admin Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
