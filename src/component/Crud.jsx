import React, { useState } from 'react'

const Crud = () => {
    const [Name,SetName] =useState("")
    const [SurName,SetSurName] =useState("")
    const [List,SetList]=useState([])
    const [Edit,SetEdit] =useState (null)
    const [filtervalue,Setfitlervalue] =useState("")
    const Handelclick = () =>{
        let obj={Name,SurName}
        if (Edit !=null){
            const copydata =[...List]
            copydata[Edit]=obj
            SetList(copydata)
            SetEdit(null)

        }
        else{
        SetList([...List,obj])
        }
        SetName("")
        SetSurName("")

    }
    const Deletedata =(index) => {
        let copydata =[...List]
        copydata.splice(index,1)
        SetList(copydata)
    }
    const Editdata =(value,index) => {
        SetName(value.Name)
        SetSurName(value.SurName)
        SetEdit(index)

    }
    const Searchlist =()=> {
        let copydata =[...List]
        let filterdata = copydata.filter(i => i.Name == filtervalue)
        SetList(filterdata)
    }
  return (
    <div>
        Name:-<input type="text" name="" id=""  value={Name}  onChange={(e) => SetName(e.target.value)}/> <br /><br />
        SurName:-<input type="text" name="" id="" value={SurName} onChange={(e) => SetSurName(e.target.value)} /> <br /><br />
        Search:-<input type="search" name="" id="" value={filtervalue} onChange={(e) => Setfitlervalue(e.target.value)} /> 
        <button onClick={Searchlist}>Search</button> <br /><br />
        <button onClick={Handelclick}>Sumbit</button>

        <table border={1}>
            <tr>
                <td>Name</td>
                <td>SurName</td>
                <td>Edit</td>
                <td>Delete</td>
            </tr>
            {
                List.map((value,index) => {
                   return(
                      <tr>
                        <td>{value.Name}</td>
                        <td>{value.SurName}</td>
                         <td>
                        <button onClick={() => Editdata(value,index)}>Edit</button>
                        </td>
                        <td>
                        <button onClick={() => Deletedata(index)}>Delete</button>
                        </td>
                      </tr>
                   )
                })
            }
        </table>

    </div>
  )
}

export default Crud