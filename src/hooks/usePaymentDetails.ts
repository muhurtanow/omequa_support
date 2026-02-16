import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";
import {
  fetchPremiumSubscription,
  fetchUserIdByMobile,
} from "@/store/actions/payment.action";

export const usePaymentDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const payment = useSelector((state: RootState) => state.payment);

  const fetchByMobile = async (mobile: string) => {
    if (!mobile) return;
    const resultAction = await dispatch(fetchUserIdByMobile({ mobileNumber: mobile }));
    if (fetchUserIdByMobile.fulfilled.match(resultAction)) {
      const userId = resultAction.payload;
      return dispatch(fetchPremiumSubscription({ userId }));
    }
  };

  const refresh = () => {
    if (!payment.userId) return Promise.resolve(null);
    return dispatch(fetchPremiumSubscription({ userId: payment.userId }));
  };

  return {
    userId: payment.userId,
    subscription: payment.subscription,
    subscriptionStatus: payment.subscriptionStatus,
    userLookupStatus: payment.userLookupStatus,
    error: payment.error,
    fetchByMobile,
    refresh,
  };
};
