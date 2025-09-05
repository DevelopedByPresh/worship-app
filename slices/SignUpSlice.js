import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://worsship.fly.dev/api'



const initialState = {
 
    loading:false,
    message:null,
    error:null,

}


export const SignUpUser = createAsyncThunk('signUp', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/register`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{

        console.log(response.data)
      
             
        return  response.data
 
    }).catch((error)=>{
    //    console.log(error.response.data,'hhhh')
    
      
 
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



// export const SignUpUser = createAsyncThunk('signUp',  async (data, { rejectWithValue }) => {
//     try {
//       const response = await axios.post(
//         `${BaseUrl}/auth/register`,
//         data,
//         { headers: { 'Content-Type': 'application/json' } }
//       );
      
//       console.log(response.data.message);
//       return response.data.message;
//     } catch (error) {
//       console.log(error.response?.data);

//       if (error.response?.status === 400) {
//         return rejectWithValue({ message: error.response.data?.message || 'Bad Request' });
//       } else if (error.response?.status === 401) {
//         return rejectWithValue({ message: error.response.data?.message });
//       } else if (error.response?.status === 409) {
//         return rejectWithValue({ message: error.response.data?.message });
//       } else if (error.response?.status === 502) {
//         return rejectWithValue({ message: 'Network error, Please try again later!' });
//       } else {
//         return rejectWithValue({ message: 'Unexpected error' });
//       }
//     }
//   }
// );




























const  SignUpSlice = createSlice({
    name:'sign-up',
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
        builders.addCase(SignUpUser.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(SignUpUser.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(SignUpUser.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })










    },









  
})



export default SignUpSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = SignUpSlice.actions




