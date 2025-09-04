import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

function createApp(el) {  
  const root = ReactDOM.createRoot(el);
  root.render(
    <React.StrictMode>
      <App rootElement={el} />
    </React.StrictMode>
  );
}
const elements = document.querySelectorAll(".wp-block-react-bits");
elements.forEach(element => createApp(element));

