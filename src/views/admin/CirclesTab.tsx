import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { CircleSearchSchema } from "@/schema/mobile.validation";
import type { CircleSearchFormValues } from "@/schema/mobile.validation";
import { toast } from "react-toastify";

import useCircles from "@/hooks/useCircles";
import type { Circle, FormMode, StatusMessage } from "@/types/circle.type";

const emptyCircle: Circle = {
  circleId: "",
  name: "",
  description: "",
  address: "",
  mobileNumber: "",
  whatsappNumber: "",
  emailAddress: "",
  lattitude: "",
  longitude: "",
  location: "",
  restrictLocation: false,
  brochureUrl: [],
  active: false,
};

const CirclesTab = () => {
  const [formMode, setFormMode] = useState<FormMode>("none");
  const [selectedCircleId, setSelectedCircleId] = useState<string | null>(null);
  const [searchMessage, setSearchMessage] = useState<StatusMessage | null>(
    null
  );
  const [activationTarget, setActivationTarget] = useState<
    "activate" | "deactivate" | null
  >(null);

  const {
    status,
    error,
    createStatus,
    createError,
    updateStatus,
    updateError,
    activeStatus,
    activeError,
    createCircle,
    searchCircle,
    updateCircle,
    activeCircle,
  } = useCircles();

  const isSearching = status === "loading";
  const isCreating = createStatus === "loading";
  const isUpdating = updateStatus === "loading";
  const isActivating = activeStatus === "loading";

  const {
    control,
    handleSubmit: handleCircleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<Circle>({
    defaultValues: emptyCircle,
  });

  const {
    control: searchControl,
    handleSubmit: handleCircleSearchSubmit,
    formState: { errors: searchErrors },
  } = useForm<CircleSearchFormValues>({
    resolver: zodResolver(CircleSearchSchema),
    defaultValues: { phoneNumber: "" },
  });

  const resolvedStatusMessage =
    searchMessage?.text || error || createError || updateError || activeError;
  const resolvedStatusColor = searchMessage?.color ?? "error";

  const handleToggleCreateForm = () => {
    if (formMode === "create") {
      reset({ ...emptyCircle });
      setFormMode("none");
    } else {
      reset({ ...emptyCircle });
      setSelectedCircleId(null);
      setFormMode("create");
    }
    setSearchMessage(null);
  };

  const handleActiveToggle = async (nextActive: boolean) => {
    const circleId = (selectedCircleId ?? getValues("circleId") ?? "").trim();

    if (!circleId) {
      toast.error("Please Create Circle Before Activating It");
      return;
    }

    try {
      setActivationTarget(nextActive ? "activate" : "deactivate");
      const updated = await activeCircle({
        circleId,
        active: nextActive,
      }).unwrap();
      setSelectedCircleId(updated.circleId);
      reset(updated);

      toast.success(
        `Circle "${updated.name}" has been ${
          updated.active ? "activated" : "deactivated"
        }.`
      );
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : "Failed to update active status. Please try again."
      );
    } finally {
      setActivationTarget(null);
    }
  };

  const handleSearchCircle = async ({
    phoneNumber,
  }: CircleSearchFormValues) => {
    const query = phoneNumber.trim();

    try {
      const result = await searchCircle({ phoneNumber: query }).unwrap();
      reset(result);
      setSelectedCircleId(result.circleId);
      setFormMode("view");
      toast.success(`Showing details for "${result.name}".`);
    } catch (err) {
      const message =
        typeof err === "string" ? err : "No circle found with that ID or name.";
      reset({ ...emptyCircle });
      setSelectedCircleId(null);
      setFormMode("none");
      toast.error(message);
    }
  };

  const handleSaveCircle = async (formValues: Circle) => {
    if (!formValues.name.trim()) {
      toast.error("Circle Name is required.");
      return;
    }

    try {
      let latestValues = formValues;

      if (formMode === "create") {
        const created = await createCircle(formValues).unwrap();
        latestValues = created;
        setSelectedCircleId(created.circleId);
        toast.success(`Circle "${created.name}" created successfully.`);
      }

      if (formMode === "edit") {
        const updated = await updateCircle(formValues).unwrap();
        latestValues = updated;
        setSelectedCircleId(updated.circleId);
        toast.success(`Circle "${updated.name}" updated successfully.`);
      }

      reset(latestValues);
      setFormMode("view");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Action failed.");
    }
  };

  return (
    <Stack spacing={3} sx={{ width: "100%" }}>
      {/* Search Section */}
      <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 3, width: "100%" }}>
        <Stack spacing={1} sx={{ width: "100%", mt: 1 }}>
          <Typography variant="h6" className="mb-2!">
            Circle Management
          </Typography>

          <Box
            component="form"
            noValidate
            onSubmit={handleCircleSearchSubmit(handleSearchCircle)}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "stretch", sm: "flex-start" }}
            >
              <Controller
                name="phoneNumber"
                control={searchControl}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Search Circle"
                    placeholder="Enter Circle Mobile Number"
                    fullWidth
                    sx={{ flex: 1, minWidth: 240 }}
                    error={!!searchErrors.phoneNumber}
                    helperText={searchErrors.phoneNumber?.message}
                  />
                )}
              />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ width: { xs: "100%", sm: "auto", height: 56 } }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  startIcon={<Search />}
                  sx={{ width: { xs: "100%", sm: "auto" }, p: "14px" }}
                  disabled={isSearching}
                >
                  {isSearching ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : (
                    "Search"
                  )}
                </Button>

                <Button
                  variant="contained"
                  color="success"
                  onClick={handleToggleCreateForm}
                  sx={{ width: { xs: "100%", sm: "auto" } }}
                >
                  {formMode === "create" ? "Close Form" : "Create Circle"}
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Paper>

      {/* Status Message */}
      {resolvedStatusMessage && (
        <Typography variant="body2" color={resolvedStatusColor} ml={1}>
          {resolvedStatusMessage}
        </Typography>
      )}

      {/* Active / Deactive Buttons */}
      {formMode === "view" && selectedCircleId && (
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="success"
            onClick={() => handleActiveToggle(true)}
            disabled={isActivating || getValues("active")}
          >
            {isActivating && activationTarget === "activate" ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Activate"
            )}
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => handleActiveToggle(false)}
            disabled={isActivating || !getValues("active")}
          >
            {isActivating && activationTarget === "deactivate" ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Deactivate"
            )}
          </Button>
        </Stack>
      )}

      {/* Form Section */}
      {formMode !== "none" && (
        <Paper sx={{ p: 3, borderRadius: 2, boxShadow: 3, width: "100%" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h6">
              {formMode === "create"
                ? "Create New Circle"
                : formMode === "edit"
                ? "Edit Circle"
                : "Circle Details"}
            </Typography>
          </Stack>

          <Box component="form" onSubmit={handleCircleSubmit(handleSaveCircle)}>
            <Stack spacing={2}>
              {/* Name */}
              <Controller
                name="name"
                control={control}
                rules={{ required: "Circle name is required." }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Name"
                    placeholder="Enter circle name"
                    disabled={formMode === "view"}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />

              {/* Description */}
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Description"
                    multiline
                    rows={2}
                    placeholder="Describe the circle"
                    disabled={formMode === "view"}
                  />
                )}
              />

              {/* Address */}
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Address"
                    placeholder="Enter address"
                    disabled={formMode === "view"}
                  />
                )}
              />

              {/* Mobile / WhatsApp */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Controller
                  name="mobileNumber"
                  rules={{ required: "Mobile number is Required." }}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Mobile Number"
                      placeholder="Enter contact number"
                      disabled={formMode === "view"}
                      error={!!errors.mobileNumber}
                      helperText={errors.mobileNumber?.message}
                    />
                  )}
                />

                <Controller
                  name="whatsappNumber"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Whatsapp Number"
                      placeholder="Enter WhatsApp number"
                      disabled={formMode === "view"}
                    />
                  )}
                />
              </Stack>

              {/* Email */}
              <Controller
                name="emailAddress"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Email Address"
                    placeholder="Enter email address"
                    disabled={formMode === "view"}
                  />
                )}
              />

              {/* Location */}
              <Controller
                name="location"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Location"
                    placeholder="Enter location"
                    disabled={formMode === "view"}
                  />
                )}
              />

              {/* Lat / Long */}
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Controller
                  name="lattitude"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Lattitude"
                      placeholder="Enter lattitude"
                      disabled={formMode === "view"}
                    />
                  )}
                />

                <Controller
                  name="longitude"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Longitude"
                      placeholder="Enter longitude"
                      disabled={formMode === "view"}
                    />
                  )}
                />
              </Stack>

              {/* Brochure */}
              <Controller
                name="brochureUrl"
                control={control}
                render={({ field }) => (
                  <TextField
                    fullWidth
                    label="Brochure URL"
                    value={field.value?.[0] ?? ""}
                    disabled={formMode === "view"}
                    onChange={(e) =>
                      field.onChange(e.target.value ? [e.target.value] : [])
                    }
                  />
                )}
              />

              {/* Actions */}
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
                {formMode === "view" && (
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => setFormMode("edit")}
                  >
                    Edit Circle
                  </Button>
                )}

                {(formMode === "create" || formMode === "edit") && (
                  <Button
                    variant="contained"
                    color="success"
                    type="submit"
                    disabled={
                      (formMode === "create" && isCreating) ||
                      (formMode === "edit" && isUpdating)
                    }
                  >
                    {formMode === "create" ? (
                      isCreating ? (
                        <CircularProgress size={22} color="inherit" />
                      ) : (
                        "Create Circle"
                      )
                    ) : isUpdating ? (
                      <CircularProgress size={22} color="inherit" />
                    ) : (
                      "Update Circle"
                    )}
                  </Button>
                )}
              </Box>
            </Stack>
          </Box>
        </Paper>
      )}
    </Stack>
  );
};

export default CirclesTab;
