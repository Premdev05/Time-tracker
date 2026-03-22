import Timeform from "@/components/timeform"
import { useState } from "react"
import TimeChart from "@/components/timechart";


const Home = () => {

  const [data,setData] = useState <{activity:string; hours:number}[]>([]);

  const handleAdd = (activity: string, hours: number) => {
    setData ((prev) => [...prev,{activity,hours}]);    
  };

  return (
      <div className='max-w-md mx-auto p-6 mt-10 bg-white rounded shadow space-y-6'>
        <h1 className='text-2xl font-bold'>Time Tracker</h1>
        <Timeform onAdd ={handleAdd}/>
        <TimeChart data={data}/>
      </div>
  )
}

export default Home
