import { Link } from "react-router-dom";
export function Bottom({label,buttontext ,to}){
    return <div className="py-2 text-sm flex justify-center">
    <div>{label}</div>
    <Link className="underline pointer pl-1 cursor-pointer" to={to}>{buttontext}</Link>
    </div>
}