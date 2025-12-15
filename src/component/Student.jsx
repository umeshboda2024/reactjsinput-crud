import React, { useState } from "react";

const Student = () => {
  const [Name, SetName] = useState("");
  const [S1, SetS1] = useState("");
  const [S2, SetS2] = useState("");
  const [S3, SetS3] = useState("");
  const [list, setlist] = useState([]);
  const [edit ,setedit]=useState(null)
    const calulatetotal = (s1,s2,s3) =>{
        return s1+s2+s3
    }
    const calculateper= (total)=>{
      return  (total/3).toFixed(2)
    }
    const calcuatemin =(s1,s2,s3) =>{
     return Math.min(s1,s2,s3)
    }
    const caluclatemax =(s1,s2,s3) =>{
       return Math.max(s1,s2,s3)
    }

  const handelclick = () => {
   

    const s1 = Number(S1);
    const s2 = Number(S2);
    const s3 = Number(S3);

  const total=calulatetotal(s1,s2,s3)
  const per = calculateper(total)
    const min =calcuatemin(s1,s2,s3)
    const max =caluclatemax(s1,s2,s3)
    let obj = { Name, S1, S2, S3 ,total,per,min,max };
    if(edit !=null){
        const copydata= [...list]
        copydata[edit]=obj
        setlist(copydata)
        setedit(null)

    }
    else{
    setlist([...list, obj]);
 
    }

    SetName("");
    SetS1("");
    SetS2("");
    SetS3("");

  };

   
  
    const Deletedata =(index) =>{
        let copydata=[...list]
        copydata.splice(index,1)
        setlist(copydata)
    }
    const Editdata =(value,index) =>{
        SetName(value.Name)
        SetS1(value.S1)
        SetS2(value.S2)
        SetS3(value.S3)
        setedit(index)
    }
  return (
    <div>
      NAME:-
      <input type="text" name="" id="Name"  value={Name} onChange={(e)=>SetName(e.target.value)}/> <br />
      <br />
      SUBJECT1:-
      <input type="number" name="" id="S1" value={S1} onChange={(e)=> SetS1(e.target.value)} />
      SUBJECT2:-
      <input type="number" name="" id="S2"value={S2} onChange={(e)=> SetS2(e.target.value)} />
      SUBJECT3:-
      <input type="number" name="" id="S3"value={S3} onChange={(e)=> SetS3(e.target.value)} /> <br />
      <br />
      <button onClick={handelclick}>SUMBIT</button>
      <table border={1}>
        <tr>
          <td>NAME</td>
          <td>SUBJECT1</td>
          <td>SUBJECT2</td>
          <td>SUBJECT3</td>
          <td>TOTAL</td>
          <td>PER</td>
          <td>MIN</td>
          <td>MAX</td>
          <td>Edit</td>
          <td>Delete</td>
        </tr>
        {list.map((value, index) => {
          return (
            <tr key={index}>
              <td>{value.Name}</td>
              <td>{value.S1}</td>
              <td>{value.S2}</td>
              <td>{value.S3}</td>
              <td>{value.total}</td>
              <td>{value.per}</td>
              <td>{value.min}</td>
              <td>{value.max}</td>
               <td>
                <button style={{color:"blue", backgroundColor:"yellow"}} onClick={()=>  Editdata(value,index)}>Edit</button>
              </td>
              <td>
                <button style={{color:"blue", backgroundColor:"yellow"}} onClick={()=> Deletedata(index) }>Delete</button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};

export default Student;
