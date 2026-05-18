import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function MyForm() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values, [name]: value}))
  }

  return (
    <form>
      <label>Title:
      <input 
        type="text" 
        name="title" 
        value={inputs.title} 
        onChange={handleChange}
      />
      </label>
      <label>Description:
        <input 
          type="text" 
          name="discription" 
          value={inputs.discription} 
          onChange={handleChange}
        />
      </label>
      <label>Status:
        <input 
          type="text" 
          name="status" 
          value={inputs.status} 
          onChange={handleChange}
        />
      </label>
      <label>MarkAsRead 
       <input
          type="text" 
          value={name}
          onChange={handleChange}
        />
        <input type="submit" />
      </label>
      <p>Current values: {inputs.title} {inputs.description} {inputes.status}</p>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <MyForm />
);
