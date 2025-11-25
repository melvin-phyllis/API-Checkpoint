import axios from "axios"

const Getuser = async (setListOfUSer) => {

    try {
        const req = await axios.get("https://jsonplaceholder.typicode.com/users")
        setListOfUSer(req?.data)
        console.log(req?.data,"ddddd")
    } catch (error) {
        console.log(error, "erreur")
    }

}

export default Getuser
