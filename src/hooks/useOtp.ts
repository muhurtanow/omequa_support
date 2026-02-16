import { useDispatch, useSelector } from "react-redux";
import { getOtpDetails } from "@/store/actions/otp.action";
import type { AppDispatch, RootState } from "@/store/store";
import { resetOtpDetails } from "@/store/reducers/otp.reducer";

const useOtp = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, status, error } = useSelector(
    (state: RootState) => state.otp
  );

  const fetchOtpDetails = async (telephone: string) => {
    return dispatch(getOtpDetails({ telephone })).unwrap();
  };

  return {
    fetchOtpDetails,
    resetOtpDetails: () => dispatch(resetOtpDetails()),
    otpDetails: data,
    status,
    error,
    isLoading: status === "loading",
  };
};

export default useOtp;
