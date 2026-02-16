import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Paper,
  TextField,
  Typography,
  Box,
  Divider,
  Chip,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-toastify";
import useOtp from "@/hooks/useOtp";
import { OtpSchema, type OtpFormValues } from "@/schema/mobile.validation";

const OtpDetailsTab = () => {
  const { fetchOtpDetails, otpDetails, isLoading, error, resetOtpDetails } =
    useOtp();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(OtpSchema),
    defaultValues: { telephone: "" },
  });

  const getErrorMessage = (error: unknown): string => {
    if (typeof error === "string") return error;
    if (error instanceof Error) return error.message;
    if ((error as any)?.message) return (error as any).message;
    return "Something went wrong";
  };

  const onSubmit = async (data: OtpFormValues) => {
    resetOtpDetails();

    try {
      const result = await fetchOtpDetails(data.telephone);

      if (!result) {
        toast.error("No OTP found for this mobile number");
        return;
      }

      toast.success("OTP details fetched successfully");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err));
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Admin OTP Details</Typography>

      {/* Search */}
      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        <Controller
          name="telephone"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Mobile Number"
              placeholder="Enter mobile number"
              error={!!errors.telephone}
              helperText={errors.telephone?.message}
            />
          )}
        />

        <Button
          variant="contained"
          onClick={handleSubmit(onSubmit)}
          disabled={isLoading}
          sx={{ minWidth: 160, height: 56 }}
        >
          {isLoading ? <CircularProgress size={22} /> : "Fetch OTP"}
        </Button>
      </Box>

      {/* RESULT */}
      <Divider sx={{ my: 3 }} />

      {/* ERROR */}
      {error && (
        <Typography color="error" mt={2}>
          {error}
        </Typography>
      )}

      {otpDetails && (
        <>
          <Typography variant="subtitle1" fontWeight={600}>
            OTP Details
          </Typography>

          <Paper variant="outlined" sx={{ p: 2, mt: 2, borderRadius: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography fontWeight={600}>OTP: {otpDetails.otp}</Typography>
              <Chip label="ACTIVE" color="success" size="small" />
            </Box>

            <Typography variant="body2" sx={{ mt: 1 }}>
              Mobile Number: {otpDetails.mobileNumber}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Created At: {new Date(otpDetails.createdAt).toLocaleString()}
            </Typography>
          </Paper>
        </>
      )}
    </Paper>
  );
};

export default OtpDetailsTab;
