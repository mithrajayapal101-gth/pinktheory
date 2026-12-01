import {getAllWishlistApi,saveWishlistApi} from './apiService'
import {toast} from 'react-toastify'

export const addToWishlist=async(product)=>{
    try{
        const response=await getAllWishlistApi()
        if(response.status===200){
            const existingProduct=response.data.find(item=>item.productId===product.id)
            if(existingProduct){
                toast.warning("Product already in wishlist")
            }else{
                const result=await saveWishlistApi({
                    productId:product.id,
                    name:product.name,
                    brand:product.brand,
                    category:product.category,
                    price:product.price,
                    rating:product.rating,
                    image:product.image
                })
                if(result.status===201){
                    toast.success("Product added to wishlist")
                }
            }
        }
    }catch(error){
        console.log(error);
        toast.error("Something went wrong")
    }
}