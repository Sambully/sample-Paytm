import { useEffect, useState } from "react"
import { Buttonbox } from "./Buttonbox"
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Users(){
    const [users,setusers] = useState([]);
    const [filter , setfilter] = useState("");
    useEffect(()=>{
        const fetchUsers = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/v1/user/bulk?filter=" + filter, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token")
                }
            });
            console.log("API Response Data:", response.data);
            if (response.data && Array.isArray(response.data.Users)) {
                setusers(response.data.Users); 
            } else {
                console.error("API did not return a valid Users array:", response.data);
                setusers([]); 
            }
        } catch (error) {
            console.error("Failed to fetch users:", error);
            setusers([]); 
        }
    };

    fetchUsers();
    },[filter])
    return <div>
        <div className="font-bold mt-6 text-lg">Users : </div>
        <div className="my-2">
            <input onChange={(e)=>{
                setfilter(e.target.value)
            }} type='text' placeholder="Search user..."  className="w-full px-2 py-1 border rounded border-slate-200"/>
        </div>
        <div>
            {users.map(function(user){
                return <Userss key={user._id} user={user} />
            })}
        </div>
    </div>
}

function Userss({user}){
    const navigation = useNavigate();
    return <div className="flex justify-between">
        <div className="flex">
        <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
            <div className="flex flex-col justify-center h-full text-xl">
                {user.firstname[0]}
            </div>
        </div>
        <div className="flex flex-col justify-center h-ful"><div>{user.firstname}{user.lastname}</div></div>
        </div>
        <div className="flex flex-col justify-center h-ful">
            <Buttonbox onClick={(e)=>{
                navigation("/sendmoney?id="+user._id+"&name="+user.firstname);
            }} label={"Send Money"}/>
        </div>
    </div>
}