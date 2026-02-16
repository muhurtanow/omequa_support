import { useDispatch, useSelector } from "react-redux";
import { blockUserFromApp, getUserDetails, unblockUserFromApp, updateUserDetails,clearUserCache } from "@/store/actions/userDetails.action";
import type {UpdateUserDetailsPayload} from "@/types/UserDeatils.type"
import type { AppDispatch, RootState } from "@/store/store";
import { resetUserDetails } from "@/store/reducers/userDetails.reducer";

const useUserDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, status, error, updateStatus, updateError,blockStatus, blockError,clearCacheStatus, clearCacheError } = useSelector(
    (state: RootState) => state.userDetails
  );

  const fetchUserDetails = async (mobileNumber: string) => {
    return dispatch(getUserDetails({ mobileNumber })).unwrap();
  };

  const UpdateUserDetails = async (payload: UpdateUserDetailsPayload) => {
    return dispatch(updateUserDetails(payload)).unwrap();
  };

  const blockUser = async (payload: { userId: string }) => {
    return dispatch(blockUserFromApp(payload)).unwrap();
  };

  const unblockUser = async (payload: { userId: string }) => {
   return dispatch(unblockUserFromApp(payload)).unwrap();
  };

  const clearCache = async (telephone: string) => {
   return dispatch(clearUserCache({ telephone })).unwrap();
  };

  return {
    fetchUserDetails,
    resetUserDetails: () => dispatch(resetUserDetails()),
    userDetails: data,
    status,
    error,
    isLoading: status === "loading",

    updateUserDetails: UpdateUserDetails,
    isUpdating: updateStatus === "loading",
    updateError,
    updateStatus,

    blockUser,
    unblockUser,
    isBlocking: blockStatus === "loading",
    blockStatus,
    blockError,


    clearCache,
    isClearingCache: clearCacheStatus === "loading",
    clearCacheStatus,
    clearCacheError,
  };
};

export default useUserDetails;
