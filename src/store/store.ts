import { configureStore } from '@reduxjs/toolkit'
import circleReducer from './reducers/circle.reducer'
import otpReducer from './reducers/otp.reducer'
import paymentReducer from './reducers/payment.reducer'
import userDetailsReducer from './reducers/userDetails.reducer'

export const store = configureStore({
  reducer: {
    circles: circleReducer,
    otp: otpReducer,
    payment: paymentReducer,
    userDetails: userDetailsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
