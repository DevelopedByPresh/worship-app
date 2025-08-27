import {configureStore} from '@reduxjs/toolkit'

import SignUpSlice from './slices/SignUpSlice';
import LoginSlice from "./slices/LoginSlice"


const store = configureStore({
    reducer:{
        signUp:SignUpSlice,
        login:LoginSlice
    }
})


export default store
