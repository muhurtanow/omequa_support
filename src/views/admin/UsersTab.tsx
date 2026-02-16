import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import {
  Paper,
  TextField,
  Typography,
  Button,
  Box,
  Divider,
  Stack,
  Chip,
  Avatar,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import { Badge, Tooltip } from "@mui/material";
import { HourglassEmpty } from "@mui/icons-material";

import {
  Edit,
  Save,
  AdminPanelSettings,
  Block,
  Cached,
  MonetizationOn,
  CheckCircle,
  Cancel,
  Person,
} from "@mui/icons-material";

import Clearcache from "@/components/Clearcache";
import Cleartransaction from "@/components/Cleartransaction";
import ConfirmAction from "@/components/ConfirmAction";
import Createadmin from "@/components/Createadmin";
import useUserDetails from "@/hooks/useUserDetails";
import {
  UserSearchSchema,
  type UserSearchFormValues,
} from "@/schema/mobile.validation";

const UsersTab = () => {
  const {
    fetchUserDetails,
    error: userDetailsError,
    isLoading,
    updateUserDetails,
    isUpdating,
    blockUser,
    unblockUser,
    isBlocking,
    clearCache,
    isClearingCache: isClearingCacheFromHook,
    clearCacheError,
  } = useUserDetails();

  const [userData, setUserData] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openAdminDialog, setOpenAdminDialog] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [transactionError, setTransactionError] = useState("");
  const [openCacheDialog, setOpenCacheDialog] = useState(false);
  const [openTransactionDialog, setOpenTransactionDialog] = useState(false);
  const [openBlockDialog, setOpenBlockDialog] = useState(false);
  const [pendingBlockState, setPendingBlockState] = useState(false);
  const [openRejectPhotoDialog, setOpenRejectPhotoDialog] = useState(false);
  const [openPhotoDialog, setOpenPhotoDialog] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSearchFormValues>({
    resolver: zodResolver(UserSearchSchema),
    defaultValues: { mobile: "" },
  });

  const handleSearch = async ({ mobile }: UserSearchFormValues) => {
    const sanitizedMobile = mobile.trim();
    setSearchError("");
    setUserData(null);
    setCurrentUserId(null);
    setEditMode(false);

    try {
      const formattedData = await fetchUserDetails(sanitizedMobile);

      if (!formattedData || !formattedData.mobileNumber) {
        setSearchError("No user data found for this mobile number");
        toast.error("No user data found for this mobile number");
        return;
      }

      setUserData({ users: formattedData });
      setCurrentUserId(formattedData.userId ?? null);
      setEditMode(false);
      toast.success("User details fetched successfully");
    } catch (error) {
      console.error("Failed to fetch user details", error);
      setUserData(null);
      setSearchError("Failed to fetch user details");
      toast.error("Failed to fetch user details");
    }
  };

  const handleChange = (field: string, value: any) => {
    setUserData((prev: any) => ({
      ...prev,
      users: {
        ...prev.users,
        [field]: value,
      },
    }));
  };

  const handleApproveProfilePhoto = () => {
    handleChange("profileImageVerified", true);
    setOpenPhotoDialog(false);
    toast.success("Profile photo verified");
  };

  const handleRejectProfilePhoto = () => {
    handleChange("profileImageUrl", "");
    handleChange("profileImageVerified", false);
    setOpenRejectPhotoDialog(false);
    setOpenPhotoDialog(false);
    toast.info("Profile photo rejected");
  };

  // ---------------- Admin ----------------
  const handleAdminToggle = (shouldBeAdmin: boolean) => {
    if (shouldBeAdmin) {
      setTransactionId("");
      setTransactionError("");
      setOpenAdminDialog(true);
    } else {
      handleChange("admin", false);
      toast.info("Admin privileges removed");
    }
  };

  const handleAdminConfirm = () => {
    if (!transactionId.trim()) {
      setTransactionError("Transaction ID is required");
      toast.error("Transaction ID is required");
      return;
    }
    handleChange("admin", true);
    setOpenAdminDialog(false);
    toast.success("Admin privileges granted");
  };

  // ---------------- Block ----------------
  const handleBlockUser = (shouldBlock: boolean) => {
    setPendingBlockState(shouldBlock);
    setOpenBlockDialog(true);
  };

  const confirmBlockUser = async () => {
    if (!currentUserId) return;

    try {
      const action = pendingBlockState ? blockUser : unblockUser;
      const updatedUser = await action({ userId: currentUserId });
      setUserData({ users: updatedUser });

      setOpenBlockDialog(false);
      toast.success(
        pendingBlockState
          ? "User blocked successfully"
          : "User unblocked successfully",
      );
    } catch (error) {
      console.error("Failed to block/unblock user", error);
      toast.error("Failed to process block status");
    }
  };

  const handleUpdateUser = async () => {
    if (!currentUserId || !userData?.users) return;

    try {
      await updateUserDetails({
        userId: currentUserId,
        ...userData.users,
      });
      setEditMode(false);
      toast.success("User details updated successfully");
    } catch (err) {
      console.error("Failed to update user", err);
      toast.error("Failed to update user details");
    }
  };

  const getProfilePhotoStatus = () => {
    if (!userData?.users?.profileImageUrl) {
      return {
        icon: null,
        label: "No profile photo uploaded",
        color: "default",
      };
    }

    if (userData?.users?.profileImageVerified) {
      return {
        icon: <CheckCircle fontSize="small" />,
        label: "Profile photo verified",
        color: "success",
      };
    }

    return {
      icon: <HourglassEmpty fontSize="small" />,
      label: "Profile photo pending verification",
      color: "warning",
    };
  };

  const hasValidUserData = Boolean(userData?.users?.mobileNumber);
  const photoStatus = getProfilePhotoStatus();

  const handleClearCache = async () => {
    console.log("telephone", userData?.users?.mobileNumber);
    if (!userData?.users?.mobileNumber) {
      toast.error("No user selected");
      return;
    }

    try {
      await clearCache(userData.users.mobileNumber);
      toast.success("User cache cleared successfully");
      setOpenCacheDialog(false);
    } catch (error) {
      console.error("Error clearing cache:", error);
      toast.error(clearCacheError || "Failed to clear user cache");
    }
  };

  return (
    <Stack spacing={4}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          User Management
        </Typography>

        <Box component="form" noValidate onSubmit={handleSubmit(handleSearch)}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Controller
              name="mobile"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Mobile Number"
                  error={!!errors.mobile || !!searchError || !!userDetailsError}
                  helperText={
                    errors.mobile?.message ||
                    searchError ||
                    userDetailsError ||
                    ""
                  }
                  disabled={isLoading}
                  onChange={(event) => {
                    field.onChange(event);
                    setSearchError("");
                  }}
                />
              )}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              sx={{ height: 56, px: 5 }}
            >
              {isLoading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Search"
              )}
            </Button>
          </Stack>
        </Box>
      </Paper>

      {hasValidUserData && (
        <Paper sx={{ p: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative", display: "inline-block" }}>
                <Tooltip title={photoStatus.label}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    badgeContent={
                      photoStatus.icon && (
                        <Box
                          sx={{
                            bgcolor:
                              photoStatus.color === "success"
                                ? "success.main"
                                : "warning.main",
                            color: "white",
                            borderRadius: "50%",
                            width: 22,
                            height: 22,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {photoStatus.icon}
                        </Box>
                      )
                    }
                  >
                    <Avatar
                      src={userData?.users?.profileImageUrl || undefined}
                      sx={{
                        width: 56,
                        height: 56,
                        cursor: userData?.users?.profileImageUrl
                          ? "pointer"
                          : "default",
                      }}
                      onClick={() => {
                        if (userData?.users?.profileImageUrl) {
                          setOpenPhotoDialog(true);
                        }
                      }}
                    >
                      <Person />
                    </Avatar>
                  </Badge>
                </Tooltip>
              </Box>
              <Box>
                <Typography variant="h6">
                  {userData?.users?.name || ""}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {userData?.users?.emailAddress || ""}
                </Typography>
              </Box>
            </Stack>

            <Chip
              color={userData?.users?.blocked ? "error" : "success"}
              icon={userData?.users?.blocked ? <Block /> : <CheckCircle />}
              label={userData?.users?.blocked ? "Blocked" : "Active"}
              sx={{ fontWeight: 600 }}
            />
          </Stack>

          {/* BASIC INFO */}
          <Divider sx={{ my: 3 }} />
          <Typography variant="subtitle1" mb={2}>
            User Information
          </Typography>

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            }}
          >
            {[
              ["name", "Name"],
              ["emailAddress", "Email"],
              ["mobileNumber", "Mobile Number"],
              ["city", "City"],
              ["gender", "Gender"],
              ["age", "Age"],
            ].map(([field, label]) => (
              <TextField
                key={field}
                label={label}
                value={(userData?.users?.[field as any] as any) ?? ""}
                disabled={!editMode}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            ))}
          </Box>

          {/* VERIFICATION STATUS */}
          <Divider sx={{ my: 4 }} />
          <Typography variant="subtitle1" mb={2}>
            Verification Status
          </Typography>

          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Chip
              icon={<CheckCircle />}
              label={
                userData?.users?.mobileVerified
                  ? "Mobile Verified"
                  : "Mobile Not Verified"
              }
              color={userData?.users?.mobileVerified ? "success" : "default"}
              variant={userData?.users?.mobileVerified ? "filled" : "outlined"}
            />

            <Chip
              icon={<CheckCircle />}
              label={
                userData?.users?.emailVerified
                  ? "Email Verified"
                  : "Email Not Verified"
              }
              color={userData?.users?.emailVerified ? "success" : "default"}
              variant={userData?.users?.emailVerified ? "filled" : "outlined"}
            />
          </Stack>

          {/* ADMIN ACTIONS */}
          <Divider sx={{ my: 4 }} />
          <Typography variant="subtitle1" mb={2}>
            Administrative Actions
          </Typography>

          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Button
              variant="contained"
              startIcon={<AdminPanelSettings />}
              onClick={() =>
                handleAdminToggle(!(userData?.users?.admin ?? false))
              }
            >
              {userData?.users?.admin ? "Remove Admin" : "Make Admin"}
            </Button>

            <Button
              variant="contained"
              color={userData?.users?.blocked ? "success" : "error"}
              startIcon={<Block />}
              disabled={isBlocking}
              onClick={() =>
                handleBlockUser(!(userData?.users?.blocked ?? false))
              }
            >
              {isBlocking
                ? "Processing..."
                : userData?.users?.blocked
                  ? "Unblock User"
                  : "Block User"}
            </Button>

            <Button
              variant="outlined"
              startIcon={<Cached />}
              onClick={() => setOpenCacheDialog(true)}
            >
              Clear Cache
            </Button>

            <Button
              variant="outlined"
              color="warning"
              startIcon={<MonetizationOn />}
              onClick={() => setOpenTransactionDialog(true)}
            >
              Clear Transactions
            </Button>
          </Stack>

          {/* FOOTER */}
          <Divider sx={{ my: 4 }} />
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="flex-end"
            spacing={2}
          >
            <Button
              variant="contained"
              startIcon={editMode ? <Save /> : <Edit />}
              onClick={() =>
                editMode ? handleUpdateUser() : setEditMode(true)
              }
              disabled={isUpdating}
            >
              {editMode ? (
                isUpdating ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Save Changes"
                )
              ) : (
                "Edit Profile"
              )}
            </Button>
            {/* 
            <Button
              variant="outlined"
              color="error"
              startIcon={<Delete />}
              onClick={() => setOpenDeleteDialog(true)}
            >
              Delete User
            </Button> */}
          </Stack>
        </Paper>
      )}

      <ConfirmAction
        open={openRejectPhotoDialog}
        onClose={() => setOpenRejectPhotoDialog(false)}
        onConfirm={handleRejectProfilePhoto}
        title="Reject Profile Photo"
        description="Are you sure you want to reject and delete this profile photo?"
        confirmText="Reject"
        confirmColor="error"
      />

      <Dialog
        open={openPhotoDialog}
        onClose={() => setOpenPhotoDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Profile Photo Verification</DialogTitle>
        <DialogContent>
          {userData?.users?.profileImageUrl ? (
            <Stack spacing={2}>
              <Box
                component="img"
                src={userData?.users?.profileImageUrl || undefined}
                sx={{
                  width: "100%",
                  height: 360,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
              <Chip
                icon={
                  userData?.users?.profileImageVerified ? (
                    <CheckCircle />
                  ) : (
                    <Cached />
                  )
                }
                label={
                  userData?.users?.profileImageVerified
                    ? "Verified"
                    : "Pending Review"
                }
                color={
                  userData?.users?.profileImageVerified ? "success" : "warning"
                }
                sx={{ alignSelf: "flex-start", fontWeight: 600 }}
              />
              {!userData?.users?.profileImageVerified && (
                <Typography variant="body2" color="text.secondary">
                  Review the uploaded image and choose to verify or reject.
                </Typography>
              )}
            </Stack>
          ) : (
            <Typography color="text.secondary">
              No profile image available for this user.
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={() => setOpenPhotoDialog(false)}>Close</Button>
          {userData?.users?.profileImageUrl &&
            !userData?.users?.profileImageVerified && (
              <>
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<CheckCircle />}
                  onClick={handleApproveProfilePhoto}
                >
                  Verify
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<Cancel />}
                  onClick={() => setOpenRejectPhotoDialog(true)}
                >
                  Reject
                </Button>
              </>
            )}
        </DialogActions>
      </Dialog>

      <Clearcache
        openCacheDialog={openCacheDialog}
        setOpenCacheDialog={setOpenCacheDialog}
        handleClearCache={handleClearCache}
      />
      {isClearingCacheFromHook && (
        <CircularProgress
          size={24}
          sx={{
            position: "fixed",
            top: "50%",
            left: "50%",
            marginTop: "-12px",
            marginLeft: "-12px",
          }}
        />
      )}

      <Cleartransaction
        openTransactionDialog={openTransactionDialog}
        setOpenTransactionDialog={setOpenTransactionDialog}
        handleClearTransactions={() => setOpenTransactionDialog(false)}
      />

      <Createadmin
        openAdminDialog={openAdminDialog}
        setOpenAdminDialog={setOpenAdminDialog}
        handleAdminConfirm={handleAdminConfirm}
        setTransactionId={setTransactionId}
        transactionError={transactionError}
        transactionId={transactionId}
      />

      <ConfirmAction
        open={openBlockDialog}
        onClose={() => setOpenBlockDialog(false)}
        onConfirm={confirmBlockUser}
        title={pendingBlockState ? "Block User?" : "Unblock User?"}
        description="Are you sure you want to do this action?"
        confirmText="Confirm"
        confirmLoading={isBlocking}
      />

      <ConfirmAction
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={() => setUserData(null)}
        title="Delete User"
        description="Are you sure you want to delete this user?"
        confirmText="Delete"
        confirmColor="error"
      />
    </Stack>
  );
};

export default UsersTab;
