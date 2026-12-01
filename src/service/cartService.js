import {addCartApi,getAllCartApi,updateCartApi} from './apiService'
import {toast} from 'react-toastify'

export const addToCart=async(product)=>{
    try{
        const productId=product.productId ?? product.id
        const response=await getAllCartApi()
        if(response.status===200){
            const existingProduct=response.data.find(item=>item.productId===productId)
            if(existingProduct){
                const result=await updateCartApi(existingProduct.id,{
                    ...existingProduct,
                    quantity:existingProduct.quantity+1
                })
                if(result.status===200){
                    toast.success("Product quantity increased")
                    return true
                }
            }else{
                const result=await addCartApi({
                    productId:productId,
                    name:product.name,
                    brand:product.brand,
                    category:product.category,
                    price:product.price,
                    rating:product.rating,
                    image:product.image,
                    quantity:1
                })
                if(result.status===201){
                    toast.success("Product added to cart")
                    return true
                }
            }
        }
    }catch(error){
        console.log(error);
        toast.error("Something went wrong")
    }
    return false
}