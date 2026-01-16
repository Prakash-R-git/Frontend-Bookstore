import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{}) //{}-its hedaer it empty
}


// 2.Login
export const loginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}
// 2.Google Login User
export const googleLoginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}
// 3.ADD BOOK API
export const AddbookAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}
// 4.getAllBooks API
export const getBooksAPI=async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks?search=${searchKey}`,{},reqHeader)
}
// 5.gethomeBooks API
export const gethomeBooksAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/gethomeBooks`,{},{})
}

// 6.Display Viewbook
export const viewBooksAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBooks/${id}`,{},reqHeader)
}
// ADMIN SIDE

// get users
export const getUsersAdminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUsers/${id}`,{},reqHeader)
}
// get books
export const getbooksAdminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks/${id}`,{},reqHeader)
}
// Admin update user
export const updateadminApi=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin/`,reqBody,reqHeader)
}
export const getadminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAdmin/`,{},reqHeader)
}
export const paymentAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment/`,reqBody,reqHeader)
}