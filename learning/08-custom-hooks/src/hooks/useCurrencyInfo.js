import { useState , useEffect} from "react";





function useCurrencyInfo(currency){
const[data,setData] = useState({});
const [loading,setLoading] = useState(false);

useEffect(()=>{
    
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency.toLowerCase()}.json`)
    .then((response) =>response.json()).then((data)=>{
        setData(data);
    })
    .catch((error)=>{
        console.log("Error",error);
    })

},[currency ])


    return data;
};

export default useCurrencyInfo;