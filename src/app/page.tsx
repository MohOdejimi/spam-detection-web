'use client'

import { useState, SubmitEvent } from "react";


export default function Home() {
  const [text, setText] = useState<string>("")

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const response = await fetch("http://172.209.209.51:8000/predict", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text
        })
      })
      const data = await response.json()
      console.log(data)

      console.log(data)
    } catch(error) {

    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
       <h1>Spam Detector</h1>
       <p>Enter a message to check whether it is spam.</p>
       <form onSubmit={handleSubmit}>
          <textarea
            id = "message"
            name = "message"
            placeholder="Enter your message here"
            onChange={event => setText(event.target.value)}
            value={text}
          />
          <button type = 'submit'>Check Message</button>
       </form>
      </main>
    </div>
  );
}
