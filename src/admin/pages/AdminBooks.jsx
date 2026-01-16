import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { useState } from 'react';
import { useEffect } from 'react';
import { getbooksAdminAPI, getUsersAdminAPI } from '../../services/allAPIs';
import { Link } from 'react-router-dom';

function AdminBooks() {

  // to get token
  const [token, setToken] = useState('')
  useEffect(() => {

    setToken(sessionStorage.getItem("token"))
  }, [])
  // 3 a state for assigning api data
  const [allBooks, setAllBooks] = useState([])
  // 1  function for api call
  const getAllBooks = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const result = await getbooksAdminAPI(reqHeader)
      console.log(result);
      setAllBooks(result.data)

    } catch (error) {
      console.log("error" + error);

    }
  }
  console.log(allBooks);

  // 2 to excute api function we need useEffecet
  useEffect(() => {
    getAllBooks()
  }, [token])



  // const [token, setToken] = useState('')
  useEffect(() => {

    setToken(sessionStorage.getItem("token"))
  }, [])
  const [allUsers, setAllUsers] = useState([])
  const getAllUsers = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const result = await getUsersAdminAPI(reqHeader)
      console.log(result);
      setAllUsers(result.data)

    } catch (error) {
      console.log("error" + error);

    }


  }
  useEffect(() => {
    getAllUsers()
  }, [token])




  return (
    <div>
      <AdminHeader />

      <section className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen">
          <AdminSideBar />
        </div>

        {/* Main content */}
        <div className="flex-1 px-6">
          <h1 className="text-center text-2xl my-5">All Books</h1>

          <Tabs aria-label="Full width tabs" variant="fullWidth">
            {/* BOOK LIST TAB */}
            <TabItem active title="BookList" icon={MdDashboard}>
              <div className="flex flex-wrap justify-start">
                {allBooks ? (
                  allBooks.map((item) => (
                    <Link key={item._id} to={`/viewBook/${item._id}`}>
                      <Card
                        className="max-w-sm py-5 px-5 shadow-2xl border-0 m-5"
                        style={{
                          height: "450px",
                          backgroundColor: "wheat",
                        }}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-[300px] w-[300px] object-cover mx-auto"
                        />

                        <h5 className="text-xl font-bold tracking-tight text-gray-900 mt-3">
                          {item.title}
                        </h5>

                        <p className="font-normal text-gray-700 line-clamp-3">
                          {item.abstract}
                        </p>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <p className="text-center w-full mt-10 text-gray-500">
                    No books found
                  </p>
                )}
              </div>
            </TabItem>

            {/* USERS TAB */}
            <TabItem title="Users" icon={HiUserCircle}>
              <div className="flex flex-wrap">
                {[1, 2, 3, 4].map((_, index) => (
                  <div key={index} className="basis-1/2 p-3">
                    {allUsers ? (
                      allUsers.map((user) => (

                        <Card className="flex justify-evenly items-center m-5 !bg-amber-50">
                          <div>
                            <p>{user._id}</p>
                            <img
                              src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/8801697a.webp"
                              className="rounded-full"
                              width="50"
                              alt="user"
                            />
                          </div>

                          <div>
                            <h5 className="font-bold tracking-tight text-gray-900">
                              {user.username}
                            </h5>
                            <h6>{user.email}</h6>
                          </div>
                        </Card>

                      ))
                    ) : (
                      <p className="text-center w-full mt-10 text-gray-500">
                        No users found
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </TabItem>
          </Tabs>
        </div>
      </section>
    </div>

  )
}

export default AdminBooks