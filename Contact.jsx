import { useState } from "react";

function Contact() {
  const [feedback, setFeedback] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    alert("Feedback Submitted Successfully");
    setFeedback("");
  };

  return (
    <div className="card">
      <h1>Contact Us</h1>

      <form onSubmit={submitHandler}>
        <textarea
          rows="5"
          placeholder="Enter your feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;