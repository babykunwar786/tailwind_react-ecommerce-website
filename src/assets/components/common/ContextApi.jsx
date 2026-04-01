import { Description } from '@headlessui/react'
import React, { createContext, useState } from 'react'
import { toast } from 'react-toastify'

const CommonContext = createContext()

export default function ContextApi({ children }) {

    const cartItems = JSON.parse(localStorage.getItem('cartItems'));
    const [cartData, setCartData] = useState(cartItems ?? [])


    const addToCart = (productInfo) => {

        const checkCart = cartData.filter((v) => {
            if (productInfo.id == v.id) {
                return v
            }
        })
        if (checkCart.length == 0) {
            const dataSave = {
                id: productInfo.id,
                name: productInfo.name,
                image: productInfo.image,
               
                Description: productInfo.Description,
                quantity: 1,
                 price: productInfo.price
            }
            const finalData = [dataSave, ...cartData]
            setCartData(finalData);
            localStorage.setItem('cartItems', JSON.stringify(finalData))
            toast.success('Add to cart')
        } else {
            const finalData = cartData.map((v) => {
                if (productInfo.id == v.id) {
                    if (v.quantity < 5) {
                        v.quantity++;
                        toast.success('update Cart')
                        return v;
                    } else {
                        toast.error('Maximun quantity reached')
                        return v;
                    }

                } else {
                    return v;
                }
            })
            setCartData(finalData);
            localStorage.setItem('cartItems', JSON.stringify(finalData))

        }

    }

    const incrementCart = (id) => {
        const finalData = cartData.map((v) => {
            if (id == v.id) {
                if (v.quantity < 5) {
                    v.quantity++;
                    toast.success('update Cart')
                    return v;
                } else {
                    toast.error('Maximun quantity reached')
                    return v;
                }

            } else {
                return v;
            }
        })
        setCartData(finalData);
        localStorage.setItem('cartItems', JSON.stringify(finalData))

    }

    const decrementCart = (id) => {
        const finalData = cartData.map((v) => {
            if (id == v.id) {
                if (v.quantity > 1) {
                    v.quantity--;
                    toast.success('update Cart')
                    return v;
                } else {
                    toast.error('Manimun quantity reached')
                    return v;
                }

            } else {
                return v;
            }
        })
        setCartData(finalData);
        localStorage.setItem('cartItems', JSON.stringify(finalData))

    }

    const deleteCart = (id) => {
        if (confirm('are you want to remove?')) {
            const finalData = cartData.filter((v) => {
                if (id != v.id) {
                    return v
                }
            })
            setCartData(finalData);
            localStorage.setItem('cartItems', JSON.stringify(finalData))
            toast.success('Delete Successfully.')
        }

    }

     const favouriteItems = JSON.parse(localStorage.getItem('favouriteItems'));
    const [favouriteData, setFavouriteData] = useState(favouriteItems ?? [])

        const addToFavourite = (productInfo) => {

        const checkFavourite = favouriteData.filter((v) => {
            if (productInfo.id == v.id) {
                return v
            }
        })
        if (checkFavourite.length == 0) {
            const dataSave = {
                id: productInfo.id,
                name: productInfo.name,
                image: productInfo.image,
                Description: productInfo.Description,
                 price: productInfo.price,
            }
            const finalData = [dataSave, ...favouriteData]
            setFavouriteData(finalData);
            localStorage.setItem('FavouriteItems', JSON.stringify(finalData))
            toast.success('Add to favourite')
        } else {

            if(favouriteData.length == 1){
                const finalData = [0];
                   setFavouriteData(finalData);
            localStorage.setItem('favouriteItems', JSON.stringify(finalData))
             toast.success('remove from  favourite')
                
            }else{
                const finalData = favouriteData.map((v) => {
                if (productInfo.id != v.id) {
                    return v;
                }
            })
     setFavouriteData(finalData);
            localStorage.setItem('favouriteItems', JSON.stringify(finalData))
             toast.success('remove from  favourite')
            }
        }

    }

    const data = { cartData, addToCart, incrementCart, decrementCart, deleteCart,addToFavourite }
    
    return (
        <>
            <CommonContext.Provider value={data}>
                {children}

            </CommonContext.Provider>


        </>
    )
}
export { CommonContext }

