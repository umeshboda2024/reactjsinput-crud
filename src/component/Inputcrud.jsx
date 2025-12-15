import { useState } from "react";

function Crud() {
    const [name ,setname]=useState('')
    const[surname,setsurname]=useState('')
    const [list , setlist]=useState([])
    const [edit,setedit]=useState(null)

    const handelclick =() =>{
        let obj={name,surname}
            if(edit !=null)
            {
               const copydata =[...list]
               copydata[edit]=obj
               setlist(copydata)
               setedit(null)
            }
            else{
                 setlist([...list,obj])
            }

    
        setname('')
        setsurname('')
    }
    const Deletedata= (index) =>{
        let copydata=[...list]
        copydata.splice(index,1)
        setlist(copydata)
    }
    const editdata =(value,index) =>{
        setname(value.name)
        setsurname(value.surname)
        setedit(index);
    }
   

  return (
   <>
   <input type="text" name="" id="" value={name} onChange={(e)=>setname(e.target.value)}/> <br /><br />
   <input type="text" name="" id="" value={surname} onChange={(e)=> setsurname(e.target.value)} /> <br /><br />
   <button onClick={handelclick}>Sumbit</button>
   <table border={1} >
    <tr>
        <td>name</td>
        <td>surname</td>
        <td>DELETE</td>
        <td>EDIT</td>
    </tr>
    {
        list.map((value,index) =>{
          return(
            <tr>
                <td>{value.name}</td>
                <td>{value.surname}</td>
                <td>
                    <button onClick={()=> editdata(value,index)}>EDIT</button>
                </td>
                <td>
                    <button onClick={()=> Deletedata(index)}>DELETE</button>
                </td>
            </tr>
          )
        })
    }
   </table>
   </>
  );
}

export default Crud;