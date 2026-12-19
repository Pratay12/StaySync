import { useState, useEffect } from "react"

function useLocalStorage(key, initialValue) {

    const[value,setvalue] = useState(()=>{
        const saveData = localStorage.getItem(key)


        if(saveData){
            return JSON.parse(saveData)
        }else{
            return initialValue
        }
    })

    useEffect(()=>{
        localStorage.setItem(key,JSON.stringify(value))
    },[key,value])
    return [value,setvalue]
}

export default useLocalStorage