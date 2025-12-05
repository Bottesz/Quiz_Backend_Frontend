import axios from "axios";
import { createContext } from "react-router";


export const KerdesekContext = createContext();

export default function getKerdesek(){
    axios.get('http://localhost:8000/api/questions')
    .then(function (response){
        console.log(response.data);
        setKerdesekLista(response.data);
    })
    .catch(function (error){
        console.log(error);
    })
    .finally(function(){

    });
}







export function KerdesekProvider  ({ children}) {
    const[loading,setLoading] = useState(true);
    const[kerdesekLista,setKerdesekLista] = useState([]);

    return (
        <KerdesekContext.Provider value={{kerdesekLista}}>
            {children}
        </KerdesekContext.Provider>
    );
}


