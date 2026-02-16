import { useDispatch, useSelector } from 'react-redux'
import { ActiveCircle, createCircle, searchCircle, updateCircle } from '@/store/actions/circle.action'
import type { SearchCircleParams } from '@/store/actions/circle.action'
import type { AppDispatch, RootState } from '@/store/store'
import type { Circle } from '@/types/circle.type'

const useCircles = () => {
  const dispatch = useDispatch<AppDispatch>()
  
  const {
    data,
    selected,
    status,
    error,
    createStatus,
    createError,
    updateStatus,
    updateError,
    activeStatus,
    activeError,
  } = useSelector((state: RootState) => state.circles)

  return {
    circles: data,
    selectedCircle: selected,
    status,
    error,
    createStatus,
    createError,
    updateStatus,
    updateError,
    activeStatus,
    activeError,

    createCircle: (payload: Circle) =>
      dispatch(createCircle(payload)),

    searchCircle: (params: SearchCircleParams) =>
      dispatch(searchCircle(params)),

    updateCircle: (payload: Circle) =>
      dispatch(updateCircle(payload)),

    activeCircle: (params: { circleId: string; active: boolean }) =>
      dispatch(ActiveCircle(params)),
  }
}

export default useCircles
