import React, { useState } from "react";
import DataNotes from "./DataNotes";

const SectionBody = () => {
  let a = 0
  const [heading, setheading] = useState('');
  const [task, settask] = useState('');
  const [alldetails, setalldetails] = useState([]);
  const [local, setlocal] = useState([]);
  function formSubmit(e) {

    e.preventDefault();

  }
  function showingData() {
    let ggg = [...alldetails]
    ggg.push({
      heading: heading,
      task: task
    })
    setalldetails(ggg);
    storingData();
    settask("");
    setheading("");
  }
  function storingData() {
    localStorage.setItem(heading, task);


  }
  function GettingDataFromLocal() {
    let a = localStorage.length;
    let jjj;
    if (a > 0) {
      for (let i = 0; i < a; i++) {
        let sac = localStorage.key(i);
        let bac = localStorage.getItem(sac);
        jjj = [...local];

        jjj.push({
          heading: sac,
          task: bac,
        })

      }


    }
   
    console.log(local);
  }

  return (
    <div>
      <form
        onSubmit={(e) => {

          formSubmit(e);
          showingData();


        }}
      >

        <div className="h-[50vh] bg-amber-200 mt-15 mb-15 ml-6 mr-6 rounded-2xl p-2">
          <div>
            <h2 className="text-2xl ">New Tasks</h2>
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter Your Heading"
              value={heading}
              onChange={(e) => {
                setheading(e.target.value);
              }}
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter Your Task"
              value={task}
              onChange={(e) => {
                settask(e.target.value);
              }}
            />
          </div>

          <button>Add</button>
        </div>

      </form>
      {

        alldetails.map((e, idx) => {
          return <DataNotes heading={e.heading} task={e.task} key={idx} />

        })



      }
      {
        GettingDataFromLocal()
      }
    </div>
  );
};

export default SectionBody;
