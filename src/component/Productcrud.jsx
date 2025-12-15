import React, { useState } from 'react'

const Productcrud = () => {
    const [Pname ,setPname] = useState("")
    const [Oriname ,setOriname] = useState("")
    const [Dumname ,setDumname] = useState("")
    const [Titlename ,setTitlename] = useState("")
    const [discount ,setdiscount] = useState("")
    const [list ,setlist] =useState([]);
    const handelclick= () =>{
        let obj ={Pname,Oriname,Dumname,Titlename,discount}
       setlist([...list,obj]);
        setPname("");
        setOriname("");
        setDumname("");
        setTitlename("");
        setdiscount("");
    }
  return (
    <div >
        PROUDCT NAME:-< input type="text" name="" id="" value={Pname} onChange={(e)=>setPname(e.target.value)} /> <br /><br />
        ORIGINAL PRICE:-<input type="number" name="" id="" value={Oriname} onChange={(e)=>setOriname(e.target.value)} /> <br /><br />
        DUMMY PRICE:-<input type="number" name="" id="" value={Dumname} onChange={(e)=>setDumname(e.target.value)} /> <br /> <br />
        TITLE:-<input type="text" name="" id="" value={Titlename} onChange={(e)=>setTitlename(e.target.value)}/> <br /><br />
        DISCOUNT:-<input type="number" name="" id="" value={discount} onChange={(e)=>setdiscount(e.target.value)}/> <br /><br />
        <button onClick={handelclick}>SUMBIT</button>


        {
            list.map((value,index) => {
                return <>

                   <div>
                    <h2>{value.Pname}</h2>
                    <p><strong>title:</strong>{value.Titlename}</p>
                    <p><strong>Original price:-</strong>{value.Oriname}</p>
                    <p><strong>dummy price</strong> <strike>{value.Dumname}</strike></p>
                    <p><strong>discount</strong>{value.discount}</p>
                   </div>
                </>
            })
        }
    </div>
  )
}

export default Productcrud