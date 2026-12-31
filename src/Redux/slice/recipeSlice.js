import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchRecipes = createAsyncThunk(
    'recipe/fetchRecipes',
    async () => {
        const response = await axios.get('https://dummyjson.com/recipes')
        return response.data.recipes
    }
)

const initialState = {
    recipes: [],allRecipes: [], searchTerm: '',loading: false,error: ''}

const filterByCuisine = (list, term) => {
    const query = term.trim().toLowerCase()
    if (!query)
         return list
    return list.filter((item) =>
        item.cuisine?.toLowerCase().includes(query)
    )
}

const recipeSlice = createSlice({
    name: 'recipe',initialState,
    reducers: {
        searchByCuisine: (state, action) => {state.searchTerm = action.payload
state.recipes = filterByCuisine(state.allRecipes, state.searchTerm)
        },
        addRecipe: (state, action) => {
            const newRecipe = {
                id: Date.now(),
                name: action.payload.name,
                image: action.payload.image,
                cuisine: action.payload.cuisine,
            }
            state.allRecipes.unshift(newRecipe)
            state.recipes = filterByCuisine(state.allRecipes, state.searchTerm)
        },
        deleteRecipe: (state, action) => 
            {state.allRecipes = state.allRecipes.filter((item) => 
                item.id !== action.payload )
            state.recipes = filterByCuisine(state.allRecipes, state.searchTerm)
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => 
                {
                state.loading = true
state.error = ''
             })
            .addCase(fetchRecipes.fulfilled, (state, action) =>
                 {
                state.loading = false
                state.allRecipes = action.payload
                state.recipes = filterByCuisine(action.payload, state.searchTerm)
                state.error = ''
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false
                state.allRecipes = []
                state.recipes = []
                state.error = action.error?.message || 'Failed to fetch recipes'
            })
    },
})

export const { searchByCuisine, addRecipe, deleteRecipe } = recipeSlice.actions
export default recipeSlice.reducer
