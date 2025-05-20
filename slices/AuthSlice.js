import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'



const initialState = {
    email:null,
   token:null,
    loading:false,
    message:null,
    error:null,
}






 const AuthSlice = createSlice({
    name:'auth',
    initialState,

    reducers:{
        clearError:(state, action)=>{
            state.error = null
        },
        clearMessage:(state, action)=>{
            state.message = null
        }
    },

    extraReducers:()=>{}
})



export default AuthSlice.reducer

export const {clearError, clearMessage} = AuthSlice.actions
