import { useState } from 'react';
import './App.css';

function App(){
  const [text, setText] = useState('');
  function handleChange(event){
    setText(event.target.value);
  }
  return (
    <div className='container'>
    <h1>Character Counter</h1>
    <textarea value={text} onChange={handleChange} placeholder="Type Something..."  />
    <p>Character: {text.length} </p>
    {text.length>100 &&
    (<p className='warning'>Warning! You have exceeded 100 characters</p>)
    }
    </div>

  );


}
export default App;
