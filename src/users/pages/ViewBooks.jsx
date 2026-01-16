import React from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { viewBooksAPI} from '../../services/allAPIs'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {loadStripe} from '@stripe/stripe-js';
function ViewBooks() {

  const token = sessionStorage.getItem("token")

  const params = useParams()
  const {id} = params

  const [viewBooks, setViewBooks] = useState([])

  const getViewBooks = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`
      }
      const result = await viewBooksAPI(id, reqHeader)
      console.log(result);
      setViewBooks(result.data)

    } catch (error) {
      console.log("error" + error);

    }
  }
  console.log(viewBooks);

  useEffect(() => {
    getViewBooks()
  }, [token])

  const makePayment=async()=>{
    alert("Payment")

const stripe = await loadStripe('pk_test_51Spm0SQxtjTm20lTJIR3029Mf83ZzgVimnh9gcSZ2UeajJyDypAmNyWfVXauipBrkoF1vzmkh4FnAr1JQMwxKYUp00kRba9kpr');
console.log(stripe);
// make api call
const reqHeader={
  Authorization:`Bearer ${token}`
}
const reqBody={
  bookDetails:bookdata
}
try {
    const response =await paymentAPI(reqBody,reqHeader)
    console.log(response);
    // consy sessionID =response.data.sessionID
    const checkoutUrl=response.data.sessionurl
    window.location.href=checkoutUrl;

    const sessionId=response.data.sessionID
    stripe.initCheckout({
      sessionId: sessionId
    });
    
} catch (err) {
  console.log(err);
  
}
}
  return (
    <div>
      <Header />
      <div className="flex justify-evenly flex-wrap p-20">
        <div className="w-1/3  ...">
          <img src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png" alt="" />
        </div>
        <div className="w-2/3 flex flex-wrap ...">
          <h1>   title :</h1>
          <h3>    Author : </h3>
          <h4>  Price : </h4>
          <p>   Description : Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita voluptatibus reprehenderit minus impedit aliquam. Commodi illo velit et excepturi quam! Voluptatibus consectetur cumque nisi laudantium molestiae, excepturi nihil aliquam minus.
            Soluta enim nostrum corporis quae ipsum. Distinctio cumque laborum iure blanditiis sit reprehenderit, iusto, quis at in corporis quaerat sed quae, veniam nemo repellat corrupti illo sunt deleniti architecto dicta.
            Reiciendis molestiae quasi libero dolores non commodi, praesentium quo sequi earum nulla a laboriosam consequuntur consequatur perferendis debitis! Id molestiae error voluptatibus vel repudiandae aliquam, eaque earum! Nulla, asperiores maiores.
          </p>

          <div className='flex'>
            <Button>back</Button>
            <Button onClick={makePayment}>Buy</Button>
          </div>
        </div>

      </div>
      <BookStoreFooter />
    </div>
  )
}

export default ViewBooks