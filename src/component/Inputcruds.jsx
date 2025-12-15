import React, { useState } from 'react'

const Inputcruds = () => {
    const [name ,setname] = useState('')
    const [surname ,setsurname] =useState('')
    const [list,setlist] =useState([])
    const [edit ,setedit] =useState(null)
    const [search ,setsearch] =useState('');
    const Handelclick =() =>{
       let obj ={name,surname}
        if (edit != null){
           let copydata=[...list]
           copydata[edit]=obj
           setlist(copydata)
           setedit(null)
        }
        else{
            setlist([...list,obj])
        }
         
         setname("")
         setsurname("")

    };
    const deletedata =(index) =>{
        let copydata =[...list]
        copydata.splice(index,1)
        setlist(copydata)

    }
    const editdata =(value,index) =>{
       setname(value.name)
       setsurname(value.surname)
       setedit(index)
    }
  return (
    <div>
      Name:-<input type="text" name="" id="" value={name} onChange={(e)=> setname(e.target.value)} />  <br /><br />
      Surname:-<input type="text" name="" id="" value={surname} onChange={(e)=> setsurname(e.target.value)}/>  <br /> <br />
      <input type="text" name="" id="" onChange={(e) => setsearch(e.target.value) } />
      <button onClick={Handelclick}>Sumbit</button>

    <table border={1}>
        <tr>
            <td>Name</td>
            <td>SurName</td>
            <td>delete</td>
            <td>edit</td>
        </tr>
        {
            list.map((value,index) =>{
                return(
                    <tr>
                        <td>{value.name}</td>
                        <td>{value.surname}</td>
                        <td><button onClick={() => editdata(value,index)}>EDIT</button></td>
                       <td> <button onClick={()=> deletedata(index)}>DELETE</button></td>
                    </tr>
                )
            })
        }
    </table>
    </div>
  )
}

export default Inputcruds ;
