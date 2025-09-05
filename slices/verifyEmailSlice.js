import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'


const BaseUrl = 'https://worsship.fly.dev/api'



const initialState = {
 
    loading:false,
    message:null,
    error:null,

}


export const VerifyUser = createAsyncThunk('verifyEmail', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/verify-email`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{

        console.log(response.data)
      
             
        return  response.data
 
    }).catch((error)=>{

    
      
 
           if(error?.response?.status === 400){
         return rejectWithValue({ message: error?.response?.data?.message || 'Bad Request' } )
 
        }

        else if(error?.response?.status === 409){
            return rejectWithValue({ message: error?.response?.data})

        }
          else if(error?.response?.status === 502){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

        }
           else if(error?.response?.status === 500){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

        }
       
    })

    return response
})































const  VerifyEmailSlice = createSlice({
    name:'verifyEmail',
    initialState,

    reducers:{
        Stoploading:(state, action) => {
            state.loading = false;
        },

        ClearError:(state, action) => {
            state.error = null
        },

        ClearMessage:(state, action) => {
            state.message = null
        }
    },


    extraReducers:(builders)=>{
        builders.addCase(VerifyUser.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(VerifyUser.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(VerifyUser.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })










    },









  
})



export default VerifyEmailSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = VerifyEmailSlice.actions




