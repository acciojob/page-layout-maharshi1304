
import React from "react";
import './../styles/App.css';

const App = () => {
  return (
    <div>
        {/* Do not remove the main div */}
    <pageLayout
         header={
           <header>
               <h1>Welcome to my website </h1>
           </header>
         }

          <p> This is the content of my website. </p>
        footer={
           <footer>
               <p>@ 2023 My website. All rights reserved.</p>
           </footer>
        }
     >
    </pageLayout>
  
    </div>
  )
}

export default App
