import axioService from "../api/axiosService";

//view all products api
export const getAllProductApi=async()=>{
    return await axioService("GET","/products",{})
}
//view single product api
export const viewProductApi=async(productid)=>{
    return await axioService("GET",`/products/${productid}`,{})
}
//save wishlist api
export const saveWishlistApi=async(productdetails)=>{
    const response=await axioService("POST","/wishlist",productdetails)
    if(response.status===201){
        window.dispatchEvent(new Event("updateCount"))
    }
    return response
}
//view all wishlist products api
export const getAllWishlistApi=async()=>{
    return await axioService("GET","/wishlist",{})
}
//delete wishlist product api
export const deleteWishlistApi=async(wishlistid)=>{
    const response=await axioService("DELETE",`/wishlist/${wishlistid}`,{})
    if(response.status===200){
        window.dispatchEvent(new Event("updateCount"))
    }
    return response
}
//add to cart api
export const addCartApi=async(productdetails)=>{
    const response=await axioService("POST","/cart",productdetails)
    if(response.status===201){
        window.dispatchEvent(new Event("updateCount"))
    }
    return response
}
//view all cart products api
export const getAllCartApi=async()=>{
    return await axioService("GET","/cart",{})
}
//update cart product api
export const updateCartApi=async(cartid,productdetails)=>{
    const response=await axioService("PUT",`/cart/${cartid}`,productdetails)
    if(response.status===200){
        window.dispatchEvent(new Event("updateCount"))
    }
    return response
}
//delete cart product api
export const deleteCartApi=async(cartid)=>{
    const response=await axioService("DELETE",`/cart/${cartid}`,{})
    if(response.status===200){
        window.dispatchEvent(new Event("updateCount"))
    }
    return response
}