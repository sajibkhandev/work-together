import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineDelete } from "react-icons/md";
import { getDatabase, push, ref, set, onValue, remove } from "firebase/database";
import toast, { Toaster } from "react-hot-toast";

const MyProject = () => {
  const db = getDatabase();
  let data = useSelector((state) => state.activeuserinfo.value);
  //  console.log(data.displayName);

  let navigate = useNavigate();
  let [popup, setPopup] = useState(false);
  let [projectname, setProjectName] = useState("");
  let [projectdescription, setProjectDescription] = useState("");
  let [allproject, setAllProject] = useState([]);

  useEffect(() => {
    if (data == null) {
      navigate("/login");
    }
  }, []);

  let handleCreateProject = () => {
    setPopup(true);
  };

  let handleCreate = () => {
    set(push(ref(db, "myproject/")), {
      projecttitle: projectname,
      projectdescription: projectdescription,
      projectownerid: data.displayName,
    }).then(() => {
      setPopup(false);
      toast.success("Project Created");
    });
  };

  useEffect(() => {
    const starCountRef = ref(db, "myproject/");
    onValue(starCountRef, (snapshot) => {
      let arr = [];
      snapshot.forEach((item) => {
        arr.push({...item.val(),  id:item.key});
      });
      setAllProject(arr);
    });
  }, []);

  let handleDelete=(name)=>{
    // console.log(name.id);

    remove(ref(db, "myproject/"+name.id))
    .then(()=>{
      toast.success("Project Deleted")
    })
    
  }

  return (
    <div>
      <Toaster />
      <button onClick={handleCreateProject} className="py-1 px-4 bg-blue-400">
        Create Project
      </button>

      <div className="flex flex-wrap gap-x-10 ml-10 mt-10">
        {allproject.map((item) => (
          <div className="w-[300px] py-10 px-4 rounded-md shadow-2xl relative">
            <MdOutlineDelete onClick={()=>handleDelete(item)} className="absolute top-5 right-5 text-xl"/>

            <li className="list-none text-3xl font-medium">{item.projecttitle}</li>
            <li className="list-none">{item.projectdescription}</li>
          </div>
        ))}
      </div>

      {popup && (
        <div className="w-full h-screen bg-black/50 absolute top-0 left-0 flex justify-center items-center">
          <div className="relative w-[500px] h-[300px] bg-white rounded-md flex flex-col justify-center items-center gap-y-4">
            <RxCross2
              onClick={() => setPopup(false)}
              className="absolute top-5 right-5"
            />
           
            <input
              onChange={(e) => setProjectName(e.target.value)}
              className="border border-black"
              type="text"
              placeholder="Task title"
            />
            <input
              onChange={(e) => setProjectDescription(e.target.value)}
              className="border border-black"
              type="text"
              placeholder="Description"
            />


           <label className="font-semibold" htmlFor="">Assign team member

            <select className="block border border-black py-1 px-3">
              <option value="">Selector Member</option>
              <option value="">sajib</option>
              <option value="">tamim</option>
              <option value="">santo</option>
            </select>
           </label>


            <button
              onClick={handleCreate}
              className="py-2 px-6 bg-blue-500 rounded-md"
            >
              Create
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProject;
