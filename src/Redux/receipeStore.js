import { configureStore } from '@reduxjs/toolkit'
import recipeReducer from './slice/recipeSlice'

const recipeStore = configureStore({
    reducer: {
        recipeReducer
    }
})

export default recipeStore