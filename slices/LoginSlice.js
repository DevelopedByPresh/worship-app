import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'


const BaseUrl = 'https://worsship.fly.dev/api'


const initialState = {
  
    loading:false,
    message:null,
    error:null,
 
}





export const LoginUser = createAsyncThunk('LoginUser', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/login`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{

        console.log(response)

    
              
            //    AsyncStorage.setItem('accessToken', response?.data?.data?.accessToken)
            //    AsyncStorage.setItem('refreshToken', response?.data?.data?.refreshToken)
            //    AsyncStorage.setItem('userCredentials', JSON.stringify(data));

          

          
             

        return  response.data.message
 
    }).catch((error)=>{

        console.log(error.response.data)

        
       
        
       
 
        if(error?.response?.status === 401){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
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












const  LoginSlice = createSlice({
    name:'login',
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
 





        builders.addCase(LoginUser.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(LoginUser.fulfilled, (state, action)=>{
            state.loading = false;
            state.message = action.payload
          
        })


        builders.addCase(LoginUser.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })


    },









  
})



export default LoginSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = LoginSlice.actions




