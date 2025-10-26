import { useState } from "react"
import { Bottom } from "../components]/Bottom"
import { Buttonbox } from "../components]/Buttonbox"
import { Heading } from "../components]/Heading"
import { Inputbox } from "../components]/Inputbox"
import { Subheading } from "../components]/Subheading"
import { useNavigate } from "react-router-dom"
import axios from "axios"


export const Signup = ()=>{
    const [firstname , setfirstname] = useState("");
    const [lastname , setlastname] = useState("");
    const [username , setusername] = useState("");
    const [password , setpass] = useState(""); 
    const navigation = useNavigate();
    return <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Heading label={"Sign Up"}/>
                <Subheading label={"Enter your information to create account"}/>
                <Inputbox label={"First Name"} placeholder={"eg. Samarth"} onChange={(e)=>{
                    setfirstname(e.target.value)
                }} />
                <Inputbox label={"Last Name"} placeholder={"eg. Pal"} onChange={(e)=>{
                    setlastname(e.target.value)
                }} />
                <Inputbox label={"Email"} placeholder={"eg. sam191@gmail.com "} onChange={(e)=>{
                    setusername(e.target.value)
                }}/>
                <Inputbox type="password" label={"Password"} placeholder={"eg. sam123"} onChange={(e)=>{
                    setpass(e.target.value)
                }}/>
                <div className="py-4">
        <Buttonbox onClick={async ()=>{
            console.log("Submitting data:", { username, firstName: firstname, lastName: lastname });

            const response = await axios.post("http://localhost:3000/api/v1/user/signup" ,{
                username,
                password,
                lastname,
                firstname
            });
            localStorage.setItem("token" , response.data.token);
            navigation("/dashboard");
        }} label={"Sign up"}/>
        </div>
                <Bottom label={"Already have an account ? "} buttontext={"Sign in"} to={"/signin"}/>

            </div>
        </div>

    </div>
}