import { createSlice } from '@reduxjs/toolkit'

export const activeuserSlice = createSlice({
  name: 'active',
  initialState: {
    value: localStorage.getItem("userinfo")? JSON.parse(localStorage.getItem("userinfo")):null
  },
  reducers: {
    activeuser: (state,action) => {
      state.value=action.payload
      // console.log(state.value);
      // console.log(action.payload);
      
      
    },
  }
})

export const { activeuser } = activeuserSlice.actions

export default activeuserSlice.reducer