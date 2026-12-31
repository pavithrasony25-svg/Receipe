import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Spinner from 'react-bootstrap/Spinner'
import { fetchRecipes, searchByCuisine, addRecipe, deleteRecipe } from '../Redux/slice/recipeSlice'

function Home() {
    const dispatch = useDispatch()
    const { recipes, loading, error } = useSelector((state) => state.recipeReducer)
    const [name, setName] = useState('')
    const [image, setImage] = useState('')
    const [cuisine, setCuisine] = useState('')

    useEffect(() => {
        dispatch(fetchRecipes())
    }, [dispatch])

    const handleAddRecipe = (e) => {
        e.preventDefault()
        if (!name.trim() || !image.trim() || !cuisine.trim()) {
            alert('Please fill in Recipe Name, Image URL, and Cuisine')
            return
        }
        dispatch(addRecipe({
            name: name.trim(),
            image: image.trim(),
            cuisine: cuisine.trim(),
        }))
        setName('')
        setImage('')
        setCuisine('')
    }

    return (
        <div className="container my-4">
            <h2 className="text-center mb-4">Recipe Management</h2>
            <div className="mb-4">
                <input type="text" className="form-control" placeholder="Search by cuisine" onChange={(e) => dispatch(searchByCuisine(e.target.value))} />
            </div>
            <form className="card shadow-sm p-4 mb-4" onSubmit={handleAddRecipe}>
                <h5 className="mb-3">Add Recipe</h5>
                <input type="text" className="form-control mb-3" placeholder="Recipe Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="Cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)} />
                <div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
            </form>
            {loading ? (
                <div className="text-center mt-5">
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : error ? (
                <div className="alert alert-danger" role="alert">{error}
                    
                </div>
            ) : (
                <div className="row g-4">
                    {recipes?.map((recipe) => (<div className="col-md-4" key={recipe.id}>
                        <div className="card shadow-sm h-100">
                            <img src={recipe.image} className="card-img-top" alt={recipe.name} style={{ height: '200px', objectFit: 'cover' }} />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{recipe.name}</h5>
                                <p className="card-text text-muted"> Cuisine: {recipe.cuisine} </p>
                                <button className="btn btn-success mt-auto" onClick={() => dispatch(deleteRecipe(recipe.id))}>Delete</button>
                            </div>
                             </div>
                             </div>
                          ))}
                </div>
            )}
        </div>
    )
}

export default Home
