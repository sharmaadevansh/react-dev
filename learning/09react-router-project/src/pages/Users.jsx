import { useSearchParams } from "react-router-dom";

function Users(){
    const [searchParams , setSearchParams] = useSearchParams();

    const id = searchParams.get("id");

    function updateUser(){
        setSearchParams({id: "200"});
    }
    return (
        <div>

            <h1> User ID : {id}</h1>
            <button onClick={updateUser} className="bg-blue-500 text-white px-4 py-2 rounded-md">Update User</button>
        </div>
    )
}
export default Users;