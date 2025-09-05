import {configureStore} from '@reduxjs/toolkit'

import SignUpSlice from './slices/SignUpSlice';
import LoginSlice from "./slices/LoginSlice"
import VerifyEmailSlice from "./slices/verifyEmailSlice"


const store = configureStore({
    reducer:{
        signUp:SignUpSlice,
        login:LoginSlice,
        VerifyEmail:VerifyEmailSlice
    }
})


export default store
