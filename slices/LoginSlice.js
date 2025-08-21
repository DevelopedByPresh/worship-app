// // features/auth/authSlice.js
// import { createSlice } from '@reduxjs/toolkit';
// import Toast from 'react-native-toast-message';
// import { loginUser } from './authThunks';

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: { user: null, status: 'idle', error: null },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => {
//         state.status = 'loading';
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.user = action.payload;
//         Toast.show({
//           type: 'success',
//           text1: 'Login successful!',
//         });
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload;
//         Toast.show({
//           type: 'error',
//           text1: 'Login failed',
//           text2: action.payload,
//         });
//       });
//   },
// });

// export default authSlice.reducer;
