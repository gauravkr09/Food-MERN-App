import React, { useEffect, useState } from 'react'
import './List.css'
import axios from "axios"
import { toast } from 'react-toastify'


const List = ({url}) => {

  // const url = "http://localhost:9000"

  const [list, setList] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/list`);
    if(response.data.success){
      setList(response.data.data)
    }
    else
    {
      toast.error("Error")
    }
  }


const removeFood = async (foodId) => {
  console.log(foodId);
  
  try {
    const response = await axios.delete(`${url}/api/delete/${foodId}`);
    if (response.data.success) {
      toast.success("Food item removed successfully");
      await fetchList(); // Refetch the list after successful removal
    } else {
      toast.error("Failed to remove food item");
    }
  } catch (error) {
    console.error("Error removing food item:", error);
    toast.error("An error occurred while removing the food item");
  }
};







console.log(list);

useEffect(()=>{
  fetchList();
},[])


  return (
    <div className='list add flex-col'>
     <p  className='text-dark' >All Foods List</p>
     <div className="list-table">
      <div className="list-table-format title">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b>Action</b>
      </div>
      {list.map((item,index)=>{
        return(
          <div key={index} className='list-table-format'>
            <img src={item.images && item.images[0]} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>${item.price}</p>
            <p onClick={()=>removeFood(item._id)} className='cursor'>X</p>
          </div>
        )

      })}
     </div>
    </div>
  )
}

export default List