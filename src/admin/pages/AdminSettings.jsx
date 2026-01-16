import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { updateadminApi } from '../../services/allAPIs';
function AdminSettings() {

 const [token, setToken] = useState("");
 const [admindata, setadmindata] = useState({});
 useEffect(()=>{
  setToken(sessionStorage.getItem("token"))
  setadmindata(JSON.parse(sessionStorage.getItem("admindata")))
 },[])

  // 1 Create a state todold admin details
  const [adminDetails, setadminDetails] = useState({
    username: "",
    password: "",
    bio: "",
    profile: ""
  })
  useEffect(()=>{
    console.log(adminDetails);
  })
  const [preview, setPreview] = useState()
  const handleFileUpload = (e) => {
    console.log(e.target.files[0]);
    const url = URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url);
  }
   const handleUpdate = async () => {
    
       console.log(adminDetails);
      //  const {username,password,bio,profile}=adminDetails
      try{
        // req header
           const reqHeader={
            Authorization: `Bearer ${token}`
           }
        
         // req Body
         const reqBody = new FormData()
         // reqBody.append("title", title)
         for (let key in adminDetails)
          {
             reqBody.append(key, adminDetails[key])
          }
         
         // api call
         const result = await updateadminApi(reqBody, reqHeader)
         console.log(result);
         if (result.status == 200) {
           const response = result.data.message
           alert(response)
         }
         else {
           alert(result.response.data)
         }
        
       }

       catch (err) {
         console.log("Error" + err);
   
       }
     };

const reset = () => {
  setadminDetails({
    username: "",
    password: "",
    bio: "",
    profile: ""
  });
  setPreview(""); // optional, to clear image preview
  console.log("Form reset"); // logs a message
}


  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div className="flex  ...">
            <div className="w-64  ...">
              <AdminSideBar />
            </div>
            <div className="w-2/3 ...">
              <div>
                <div className="min-h-screen w-full bg-white px-10 py-10">
                  <h1 className="text-3xl font-semibold text-center mb-10">Settings</h1>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Left Side - Text */}
                    <div className="text-justify text-gray-700 leading-relaxed font-light">
                      <p className="mb-6">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
                        id maxime quia asperiores in cupiditate voluptatum quisquam nemo
                        vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
                        Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
                        adipisicing elit. Sed neque, facilis?
                      </p>
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
                        id maxime quia asperiores in cupiditate voluptatum quisquam nemo
                        vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
                        Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
                        adipisicing elit. Sed neque, facilis, consequatur quos eveniet
                        inventore ipsam beatae iure fugiat eligendi quae laborum incidunt eum
                        quis, est blanditiis exercitationem velit excepturi?
                      </p>
                    </div>

                    {/* Right Side - Profile Card */}
                    <div className="bg-blue-100 p-8 rounded-lg shadow-md flex flex-col items-center">
                      {/* Image Section */}
                      <div className="relative w-28 h-28 mb-6">
                        <label htmlFor="uploadImg"></label>
                        <input onChange={(e) => handleFileUpload(e)} type="file" name='uploadImg' id='uploadImg' />
                        <img
                          src={
                            preview ? preview :
                              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJNLhOCBS5ItacmU8rpEKha7l9M3ngRnSRBQ&s"}
                          alt="Profile"
                          className="w-full h-full rounded-full object-cover border border-gray-300"
                        />
                        <div id='uploadImg' className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition">
                          ✏️
                        </div>
                      </div>

                      {/* Input Fields */}
                      <div className="w-full flex flex-col gap-4 mb-6">
                        <input
                         value={adminDetails.username}
                         onChange={(e) => {  
                          setadminDetails({...adminDetails,username: e.target.value,})
                        }}
                        
                          type="text"
                          placeholder="Name"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        
                        <input
                         onChange={(e) => setadminDetails({...adminDetails,password: e.target.value,})}
                          type="password"
                          placeholder="Password"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <input
                           onChange={(e) => setadminDetails({...adminDetails,bio: e.target.value,})}
                          type="text"
                          placeholder="bio"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4 w-full justify-center">
                        <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-md transition" onClick={reset}>
                          Reset
                        </button>
                        <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-md transition" onClick={(handleUpdate)}>
                          Update
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminSettings
