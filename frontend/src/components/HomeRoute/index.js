import Cookies from "js-cookie";
import { useNavigate} from "react-router-dom";

const courses=[
    {
        id:1,
        name:"React",
        image:"https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop"
    },
    {
        id:2,
        name:"Node",
        image:"https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop"
    },
    {
        id:3,
        name:"express",
        image:"https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop"
    },
    {
        id:4,
        name:"MongoDB",
        image:"https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=300&fit=crop"
    },
    {
        id:5,
        name:"Python",
        image:"https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop"
    },
    {
        id:6,
        name:"JavaScript",
        image:"https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop"
    }
]
        


const Home = () =>{

    const navigate = useNavigate();
    const handleLogout = () => {
        Cookies.remove("jwt_token");
        navigate("/login");
    };

    return(
        <div className="flex flex-col items-center self-center h-screen">
            <p className="text-center text-2xl font-semibold text-pink-500">Welcome to Dashboard !!!</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {courses.map((course) => (
                    <div key={course.id} className="flex flex-col items-center bg-white rounded-lg shadow-md p-4">
                        <img src={course.image} alt={course.name} className="w-full h-48 object-cover rounded-md mb-3" />
                        <p className="text-center text-lg font-medium text-gray-700">{course.name}</p>
                    </div>
                ))}
            </div>

            <button onClick={handleLogout} className="mt-4 border-none bg-pink-500 rounded-md h-[40px] w-[130px] text-white">Logout</button>
        </div>
    )

}

export default Home;