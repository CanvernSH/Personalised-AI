import React, {useEffect, useState} from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';


/* Import Gemini AI model using API */

const geminiAPI = new GoogleGenerativeAI(process.env.REACT_APP_API_KEY);

async function getResponse(contexttext, prompttext) {
  const geminiModel = geminiAPI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const output = await geminiModel.generateContent('Context: {' + contexttext + '}. Ensure this information is only used if specifically asked. Otherwise answer the prompt directly without addressing the context given. Prompt: ' + prompttext);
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
    setResponseText(getResponse(contextText, promptText));
  };


  const [lineNumber, setLineNumber] = useState([]);
  const handleLineNumber = () => {
    if (promptText.trim() != '' && responseText != '') {
      setLineNumber([...lineNumber, promptText, responseText]);
    }
  }

  const [context, setContext] = useState(false);
  const handleContext = () => {
    setContext(!context);
  }

  const [contextNew, setContextNew] = useState('');

  const [contextText, setContextText] = useState('The company is 20 years old. We are based in New York. We hired 20,000 staff last year.');
  const handleContextText = () => {
    setContextText(contextNew);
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
          <br></br>
          <button style={{backgroundColor: 'grey'}} onClick={handleContext}>Edit context</button>
          <br></br><br></br>
          {context && <div>
            <div>
          {context && <textarea style={{backgroundColor:'grey'}} onChange={(e) => {setContextNew(event.target.value)}}></textarea>} </div>
          <div> {context && <button style={{backgroundColor: 'grey'}} onClick={handleContextText}>Update</button>} </div>
          </div>}
          {context && <br></br>}
          {contextText}
        </div>

      </div>

      <div>
        <h2 style={{color: 'white'}}>Prompt: {promptText}</h2>
      </div>
      <div>
        <h2 style={{color: 'white'}}>Response: {responseText}</h2>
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