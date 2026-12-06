import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const product_uri = process.env.NEXT_PUBLIC_API_URI;
// 1. create a product details
export const createProduct = createAsyncThunk<any,any,{rejectValue:string}>(
    'post/product',
    async({form,accessToken}, { rejectWithValue })=>{
        try {
            const { data } = await axios.post(`${product_uri}/product/products`,form,{
                headers:{'Content-Type':'application/json',
                    'Authorization':`Bearer ${accessToken}`
                },
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue("something went wrong")
        }
    }
);

// 2. get Product by sellerId
export const sellerProduct = createAsyncThunk<any, string, {rejectValue:string}>(
    'get/sellerProduct',
    async(accessToken, { rejectWithValue})=>{
        try {
            const { data } = await axios.get(`${product_uri}/product/products/seller`,{
                headers:{'Content-Type':'application/json',
                    'Authorization':`Bearer ${accessToken}`
                },
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue("something went wrong")
        }
    }
)

// 2.1. get all products
export const getAllProducts = createAsyncThunk<any,number,{rejectValue:string}>(
    'get/Allproduct',
    async(page, { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${product_uri}/product/products`,{
                headers:{'Content-Type':'application/json'},
                params:{page:page},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue('something went wrong')
        }
    }
)

// 3. get product by id
export const getProductbyId = createAsyncThunk<any,string,{rejectValue:string}>(
    'get/productbyId',
    async(id, { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${product_uri}/product/products/${id}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
             if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue('something went wrong')
        }
    }
)

// 4. get product by slug 
export const getProductWithSlug = createAsyncThunk<any,string,{rejectValue:string}>(
    'get/productbyslug',
    async(slug, { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${product_uri}/product/products/slug/${slug}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
              if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue('something went wrong')
        }
    }
)

// 5. update product by id
export const updateProductbyId = createAsyncThunk<any,any,{rejectValue:string}>(
    'update/product',
    async({id,form,accessToken}, { rejectWithValue })=>{
        try {
            const {data} = await axios.patch(`${product_uri}/product/products/${id}`,form,{
                headers:{'Content-Type':'application/json',
                    'Authorization':`Bearer ${accessToken}`
                },
                withCredentials:true,
            })
            return data;
        } catch (error) {
              if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue('something went wrong')
        }
    }
)

// 6. delete product by Id
export const deleteProductbyId = createAsyncThunk<any,any,{rejectValue:string}>(
    'delete/products',
    async({id, accessToken}, {rejectWithValue})=>{
        try {
           const { data } = await axios.delete(`${product_uri}/product/products/${id}`,{
            headers:{'Content-Type':'application/json',
                'Authorization':`Bearer ${accessToken}`
            },
            withCredentials:true,
           }) 
           return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue('something went wrong')
        }
    }
)

// 7. serach product 
export const searchProduct = createAsyncThunk<any, any, {rejectValue:string}>(
    'search/product',
    async(search, { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${product_uri}/product/searchproduct`,{
                params:{
                    search:search,
                },
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue("something went wrong")
        }
    }
)

// 8. Search product by CategoryId
export const searchByCategoryId = createAsyncThunk<any,any,{rejectValue:string}>(
    'product/CategoryId',
    async({categoryId,page=1}, { rejectWithValue})=>{
        try {
            const {data} = await axios.get(`${product_uri}/product/search/products/category`,{
                params:{
                    page:page,
                    categoryId,
                },
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(axios.isAxiosError(error)){
                return rejectWithValue(error.response?.data.message)
            }
            return rejectWithValue("something went wrong")
        }
    }
)