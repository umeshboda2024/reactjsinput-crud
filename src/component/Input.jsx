import { useState } from "react";

function Input() {
  const [data, setdata] = useState([]);
  const [text, settext] = useState("");
  const [editid, editindex] = useState(null);

  const change = () => {
    const copydata = [...data];
    if (editid !== null) {
      copydata[editid] = text;
      setdata(copydata);
      editindex(null);
    } else {
      setdata([...data, text]);
    }

    settext("");
  };

  const deletedata = (index) => {
    const newdata = [...data];
    newdata.splice(index, 1);
    setdata(newdata);
  };
  const editdata = (index) => {
    settext(data[index]);
    editindex(index);
  };

  return (
    <div className="App">
      <input
        type="text"
        value={text}
        onChange={(el) => settext(el.target.value)}
      />

      <button onClick={change}>click me</button>

      {data.map((el, index) => {
        return (
          <>
            <h1>{el}</h1>
            <button onClick={() => deletedata(index)}>delete</button>
            <button onClick={() => editdata(index)}>edit</button>
          </>
        );
      })}
    </div>
  );
}

export default Input;
