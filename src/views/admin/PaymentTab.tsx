import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Paper,
  TextField,
  Typography,
  Box,
  Divider,
  IconButton,
  CircularProgress,
} from "@mui/material";
import {
  Refresh,
  CheckCircle,
  Cancel,
  HourglassEmpty,
} from "@mui/icons-material";
import { toast } from "react-toastify";
import { usePaymentDetails } from "@/hooks/usePaymentDetails";
import { useState } from "react";
import {
  PaymentSchema,
  type PaymentFormValues,
} from "@/schema/mobile.validation";

const getStatusIcon = (expiredAt?: string) => {
  if (!expiredAt) return <HourglassEmpty color="warning" />;
  const isExpired = new Date(expiredAt) < new Date();
  return isExpired ? <Cancel color="error" /> : <CheckCircle color="success" />;
};

const PaymentTab = () => {
  const [isRefreshLoading, setIsRefreshLoading] = useState(false);

  const {
    userId,
    subscription,
    subscriptionStatus,
    userLookupStatus,
    fetchByMobile,
    refresh,
  } = usePaymentDetails();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: { mobile: "" },
  });

  const getErrorMessage = (error: unknown): string => {
    if (typeof error === "string") return error;
    if (error instanceof Error) return error.message;
    if ((error as any)?.message) return (error as any).message;
    return "Something went wrong";
  };

  const onSubmit = async (data: PaymentFormValues) => {
    try {
      const result = await fetchByMobile(data.mobile);

      if (!result) {
        toast.error("No payment records found for this mobile number");
        return;
      }

      toast.success("Payment details fetched successfully");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err));
    }
  };

  const isFetchLoading =
    userLookupStatus === "loading" ||
    (subscriptionStatus === "loading" && !isRefreshLoading);

  const handleRefresh = async () => {
    setIsRefreshLoading(true);

    try {
      await refresh();
      toast.success("Subscription refreshed successfully");
    } catch (err: unknown) {
      console.error(err);
      toast.error(getErrorMessage(err));
    } finally {
      setIsRefreshLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6">Payment Transactions</Typography>

      {/* Input Row */}
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Controller
          name="mobile"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Mobile Number"
              placeholder="Enter mobile number"
              error={!!errors.mobile}
              helperText={errors.mobile?.message}
            />
          )}
        />

        <Button
          variant="contained"
          onClick={handleSubmit(onSubmit)}
          disabled={isFetchLoading}
          sx={{ minWidth: 180, height: 56 }}
        >
          {isFetchLoading ? (
            <CircularProgress size={22} />
          ) : (
            "Fetch Transaction"
          )}
        </Button>
      </Box>

      {/* Subscription */}
      {subscription && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {getStatusIcon(subscription.expiredAt)}
              <Typography variant="subtitle1" fontWeight={600}>
                Subscription Details
              </Typography>
            </Box>
            <IconButton onClick={handleRefresh} disabled={isRefreshLoading}>
              {isRefreshLoading ? <CircularProgress size={24} /> : <Refresh />}
            </IconButton>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography>
              <strong>User ID:</strong> {userId || "N/A"}
            </Typography>
            <Typography>
              <strong>Subscription ID:</strong>{" "}
              {subscription.subscriptionId || "N/A"}
            </Typography>
            <Typography>
              <strong>Payment Vendor:</strong>{" "}
              {subscription.paymentVendor || "N/A"}
            </Typography>
            <Typography>
              <strong>Created At:</strong>{" "}
              {subscription.createdAt
                ? new Date(subscription.createdAt).toLocaleString()
                : "N/A"}
            </Typography>
            <Typography>
              <strong>Expires At:</strong>{" "}
              {subscription.expiredAt
                ? new Date(subscription.expiredAt).toLocaleString()
                : "N/A"}
            </Typography>
          </Box>
        </>
      )}
    </Paper>
  );
};

export default PaymentTab;
