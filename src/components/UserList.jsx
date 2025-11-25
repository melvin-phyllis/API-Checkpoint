import { useEffect, useState } from "react"
import Getuser from "../controllers/Getuser"
import OpenModal from "./openModal"

const UserList = () => {

    const [listOfUSer, setListOfUSer] = useState([])

    const [user, setUser] = useState({})

    useEffect(() => {

        Getuser(setListOfUSer)
    }
        , [])

    return (
        <>
            <div className="space-y-5 mt-5 min-h-screen bg-base-100">
                <h1 className="text-5xl text-center font-extrabold text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/60 mb-10 drop-shadow-sm py-5">Liste d'utilisateurs</h1>

                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-5 container mx-auto">
                        {listOfUSer.length > 0 ? listOfUSer.map(item => (
                            <div key={item.id} className="card bg-base-100 cursor-pointer  hover:shadow-xl  hover:-translate-y-2 transition-all duration-300 border  overflow-hidden group">
                                <figure className="px-5 py-5">
                                    <img src="/fzferferfr.jpg" alt="User Avatar" className="rounded-xl w-32 h-32 object-cover ring-4 ring-base-200 group-hover:ring-primary transition-all" />
                                </figure>
                                <div className="card-body items-center text-center p-6">
                                    <h2 className="card-title text-lg font-bold text-base-content">{item?.username}</h2>
                                    <div className="text-sm text-base-content/70 flex flex-col gap-1 w-full">
                                        <div className="flex justify-between w-full border-b border-base-200 pb-1">
                                            <span className="font-semibold">Nom:</span>
                                            <span>{item?.name}</span>
                                        </div>
                                        <div className="flex justify-between w-full pt-1">
                                            <span className="font-semibold">Email:</span>
                                            <span className="truncate max-w-[150px]" title={item?.email}>{item?.email}</span>
                                        </div>
                                    </div>

                                    <div className="card-actions mt-4">
                                        <label htmlFor="my_modal_7" className="btn btn-primary btn-sm px-6 rounded-full shadow-md hover:shadow-lg" onClick={() => setUser(item)}>Voir plus</label>
                                    </div>
                                </div>
                            </div>
                        )) : (<div className="col-span-full text-center text-xl text-base-content/50 py-20">Aucun utilisateur trouvé</div>)
                        }
                    </div>
                </div>
            </div>

            <OpenModal user={user} />
        </>
    )
}

export default UserList
