import { useState } from "react"
import { Bottom } from "../components]/Bottom"
import { Buttonbox } from "../components]/Buttonbox"
import { Heading } from "../components]/Heading"
import { Inputbox } from "../components]/Inputbox"
import { Subheading } from "../components]/Subheading"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export const Signin = ()=>{
    const [username , setusername]=useState("");
    const [password , setpassword]=useState("");
    const navigation = useNavigate();
    return <div className="bg-slate-300 h-screen flex justify-center">
    <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
        <Heading label={"Sign in"}/>
        <Subheading label={"Enter your credentials to access your account"}/>
        <Inputbox onChange={(e)=>{
            setusername(e.target.value);
        }} label={"Email"} placeholder={"eg. samarth191@gmail.com"}/>
        <Inputbox type="password" onChange={(e)=>{
            setpassword(e.target.value);
        }} label={"Password"} placeholder={"eg. sam191"}/>
        <div className="py-4">
        <Buttonbox onClick={async ()=>{
            const response = await axios.post("http://localhost:3000/api/v1/user/signin" ,{
                username,
                password
            })
            localStorage.setItem("token",response.data.token);
            navigation("/dashboard")
        }} label={"Sign in"}/>
        </div>
            <Bottom label={"Create new account ? "} buttontext={"Sign up"} to={"/signup"}/>
        </div>
    </div>

    </div>
}