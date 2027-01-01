import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getDatabase, ref, onValue } from "firebase/database";

const TeamMember = () => {
  const db = getDatabase();
  const [alluser, setAlluser] = useState([]);
  const [search, setSearch] = useState([]);
  const [input, setInput] = useState("");

  let data = useSelector((state) => state.activeuserinfo.value);
  let navigate = useNavigate();

  useEffect(() => {
    if (data == null) {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    const userRef = ref(db, "allusers/");
    let arr = [];
    onValue(userRef, (snapshot) => {
      snapshot.forEach((item) => {
        arr.push({ ...item.val(), id: item.key });
      });
      setAlluser(arr);
    });
  }, []);

  let handleSearch=(e)=>{
    setInput(e.target.value);

   let search = alluser.filter(item=>item.name.toLowerCase().includes(e.target.value.toLowerCase()))
   setSearch(search);
   
    
    
  }

  return (
    <div>
      <h1 className="font-bold text-3xl">Find & Manage Team Members</h1>
      <div className="w-[600px] relative mt-5">
        <input onChange={handleSearch} className="border border-black w-full py-2 px-4" type="text" />
        <button className="bg-blue-400 py-2 px-6 absolute top-1/2 -translate-y-1/2 right-0">
          Search Member
        </button>
      </div>
      {
        input.length>0 &&
        search.length>0 &&
        search.map((item,index)=>(
          <div className="bg-black/30 px-4  py-2 w-[600px] ">
        <div className="flex justify-between items-cnter">
          <h2>{index}</h2>
          <h2>{item.name}</h2>
          <button className="py-1 px-2 bg-blue-400">add member</button>
        </div>
        
      </div>
        ))
      }

      <h2 className="text-2xl font-semibold mb-10">People You Can Add</h2>

      <div className="flex flex-wrap gap-5 ">
        {alluser.map((item) => (
          <div className="flex justify-around items-center w-[500px] shadow-2xl py-5 rounded-md">
            <div className="w-10 h-10 border border-black/50 rounded-full">
              <img src={item.profile} className="w-full h-full rounded-full" />
            </div>
            <div>
              <h4>{item.name}</h4>
              <p>{item.email}</p>
            </div>
            <button className="bg-blue-400 py-2 px-5 rounded-md">
              Add member
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamMember;
