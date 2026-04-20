import { authActions } from "@/store/slice/authSlice";
import { useAppDispatch } from "@/hooks/useRedux";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link, Outlet } from "react-router-dom";

const drawerWidth = 280;

const AdminLayout = () => {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(authActions.logout());
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "var(--color-parchment)",
      }}
    >
      {/* Sidebar (Drawer) */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "var(--color-ivory)",
            borderRight: "1px solid var(--color-border-cream)",
          },
        }}
      >
        <Toolbar sx={{ height: 80, px: 4 }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              color: "var(--color-terracotta)",
              textDecoration: "none",
            }}
            component={Link}
            to="/admin"
          >
            Students Admin
          </Typography>
        </Toolbar>

        <Divider sx={{ borderColor: "var(--color-border-cream)" }} />

        <List sx={{ p: 2 }}>
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              component={Link}
              to="/admin"
              sx={{
                borderRadius: "12px",
                "&:hover": { bgcolor: "var(--color-sand)" },
              }}
            >
              <ListItemText
                primary={
                  <Typography sx={{ fontWeight: 500, color: "var(--color-near-black)" }}>
                    Dashboard
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              component={Link}
              to="/admin/students"
              sx={{
                borderRadius: "12px",
                "&:hover": { bgcolor: "var(--color-sand)" },
                "&.Mui-selected": { bgcolor: "var(--color-sand)" },
              }}
            >
              <ListItemText
                primary={
                  <Typography sx={{ fontWeight: 500, color: "var(--color-near-black)" }}>
                    Quản lý sinh viên
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/admin/cities"
              sx={{
                borderRadius: "12px",
                "&:hover": { bgcolor: "var(--color-sand)" },
              }}
            >
              <ListItemText
                primary={
                  <Typography sx={{ fontWeight: 500, color: "var(--color-near-black)" }}>
                    Quản lý khu vực
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        </List>

        <Box sx={{ mt: "auto", p: 2 }}>
          <Button
            fullWidth
            onClick={handleLogout}
            sx={{
              justifyContent: "flex-start",
              px: 2,
              py: 1.5,
              borderRadius: "12px",
              color: "var(--color-crimson)",
              fontWeight: 600,
              "&:hover": { bgcolor: "rgba(181, 51, 51, 0.05)" },
            }}
          >
            Đăng xuất
          </Button>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: "rgba(255, 255, 255, 0.5)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid var(--color-border-cream)",
          }}
        >
          <Toolbar sx={{ height: 60, px: 3, justifyContent: "space-between" }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                color: "var(--color-stone-gray)",
              }}
            >
              "Chào buổi sáng, Admin."
            </Typography>

            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                bgcolor: "var(--color-sand)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                color: "var(--color-terracotta)",
                border: "1px solid var(--color-border-cream)",
              }}
            >
              A
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: 2, flexGrow: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <Box
            sx={{
              bgcolor: "white",
              p: 3,
              borderRadius: "24px",
              boxShadow: "var(--shadow-whisper)",
              border: "1px solid var(--color-border-cream)",
              flexGrow: 1,
              overflow: "hidden",
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
