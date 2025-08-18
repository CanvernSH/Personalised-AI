import React, {useEffect, useState} from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';


/* Import Gemini AI model using API */

const geminiAPI = new GoogleGenerativeAI(process.env.REACT_APP_API_KEY);

async function getResponse(prompttext) {
  const geminiModel = geminiAPI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const output = await geminiModel.generateContent(prompttext);
  const response1 = output.response.text();
  return response1 
}

function App () {

  useEffect(() => {document.body.style.backgroundColor='black';}, []);

  const [responseText, setResponseText] = useState("Send a New Request!");
  const [promptText, setPromptText] = useState('');

  const handleTextArea = (event) => {
    setPromptText(event.target.value);
    setResponseText('');
  };
  
  const handleResponse = () => {
    setResponseText(getResponse(promptText));
  };


  const [lineNumber, setLineNumber] = useState([]);
  const handleLineNumber = () => {
    if (promptText.trim() != '' && responseText != '') {
      setLineNumber([...lineNumber, promptText, responseText]);
    }
  }


  return (
    <div>
      <div>
        <h1 style={{color: 'white', textAlign: 'center'}}> Personalised AI Model </h1>
      </div>
      <div className='flex-box'>

        <div style={{color: 'white'}} className='left-box'>
          <div>
            <textarea onChange={handleTextArea}></textarea>
          </div>
          <button onClick={handleResponse}>Send Request</button>
        </div>

        <div style={{color: 'white'}} className='right-box'>
          Personalised information for company: 
          <br></br><br></br>
          The company is 20 years old. We are based in New York. We hired 20,000 staff last year.
        </div>

      </div>

      <div>
        <h2 style={{color: 'white'}}>Prompt: {promptText}</h2>
      </div>
      <div>
        <h2 class='responsetext' style={{color: 'white'}}>Response: {responseText}</h2>
      </div>

      <div>
        <button onClick={handleLineNumber} style={{backgroundColor:'grey'}}>Add new prompt and response</button>
        <button onClick={() => setLineNumber([])} style={{backgroundColor:'grey'}}>Clear data</button>

        {/* Render each line using the lines state */}
        {lineNumber.map((line, index) => (
          // Use a unique key for each item when mapping
          <p key={index} style={{color: 'white'}}> {index%2===0 ? ('Prompt: ') : ('Response: ')} {line} </p>
        ))}
      </div>
      

    </div>
  )
}


export default App;