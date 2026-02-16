import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
} from "@mui/material";
import { Groups, PeopleAlt, Payment, Key, Logout } from "@mui/icons-material";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import Header from "@/layouts/header";

const drawerWidth = 240;

const navItems = [
  {
    text: "Circles",
    path: "/admin/circles",
    icon: <Groups fontSize="medium" />,
  },
  {
    text: "Users",
    path: "/admin/users",
    icon: <PeopleAlt fontSize="medium" />,
  },
  {
    text: "Payment",
    path: "/admin/payment",
    icon: <Payment fontSize="medium" />,
  },
  {
    text: "OTP Details",
    path: "/admin/otp-details",
    icon: <Key fontSize="medium" />,
  },
];

const Dashboard = () => {
  const location = useLocation();

  return (
    <Box className="flex">
      <Header />

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid",
            borderColor: "divider",
            backgroundColor: "grey.50",
          },
        }}
      >
        <Box className="flex flex-col h-full">
          <Toolbar />
          <Divider />

          {/* NAVIGATION */}
          <List sx={{ flexGrow: 1 }}>
            {navItems.map((item) => {
              const active = location.pathname === item.path;

              return (
                <ListItem key={item.path} disablePadding>
                  <ListItemButton
                    component={NavLink}
                    to={item.path}
                    selected={active}
                    className={`transition-colors ${
                      active
                        ? "text-indigo-600"
                        : "text-gray-600 hover:text-indigo-600"
                    }`}
                    sx={{
                      mx: 1,
                      my: 0.5,
                      borderRadius: 2,
                      position: "relative",

                      "&::before": active
                        ? {
                            content: '""',
                            position: "absolute",
                            left: 0,
                            top: 6,
                            bottom: 6,
                            width: 4,
                            borderRadius: 4,
                            bgcolor: "primary.main",
                          }
                        : {},

                      ...(active
                        ? { bgcolor: "primary.light" }
                        : {
                            "&:hover": {
                              bgcolor: "action.hover",
                            },
                          }),
                    }}
                  >
                    <ListItemIcon
                      sx={{ minWidth: 40 }}
                      className={active ? "text-indigo-600" : "text-gray-500"}
                    >
                      {item.icon}
                    </ListItemIcon>

                    <ListItemText
                      primary={item.text}
                      primaryTypographyProps={{
                        className: active ? "font-semibold" : "font-medium",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>

          <Divider />

          {/* LOGOUT */}
          <ListItem sx={{ mt: "auto" }}>
            <ListItemButton
              onClick={() => console.log("Logout")}
              className="text-red-600 hover:bg-red-50 mb-2"
              sx={{ mx: 1, borderRadius: 2 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }} className="text-red-600">
                <Logout />
              </ListItemIcon>
              <ListItemText
                primary="Logout"
                primaryTypographyProps={{
                  className: "font-medium",
                }}
              />
            </ListItemButton>
          </ListItem>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Dashboard;
