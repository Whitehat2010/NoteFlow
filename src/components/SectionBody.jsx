import React, { useState } from "react";
import DataNotes from "./DataNotes";

const SectionBody = () => {
  let a = 0
  const [heading, setheading] = useState('');
  const [task, settask] = useState('');
  const [alldetails, setalldetails] = useState([]);
  function formSubmit(e) {

    e.preventDefault();

  }
  function showingData() {

    let ggg = [...alldetails]

    if (heading === "" || task === "") {
      confirm("Please fill the data")
    }
    else {
      ggg.push({
        heading: heading,
        task: task
      })

      setalldetails(ggg);
      settask("");
      setheading("");
    }


  }


  return (
    <div className="flex flex-wrap min-h-screen min-w-full">
      <form
        onSubmit={(e) => {

          formSubmit(e);

          showingData();


        }}
        className="m-auto"
      >

        <div className="h-125 w-125 bg-[#B0B0B0] mt-15 mb-15 rounded-2xl p-2 ">
          <div>
            <h2 className=" text-center text-3xl font-bold">New Tasks</h2>
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter Your Heading"
              value={heading}
              className="h-12.5 p-3 border-3 rounded-lg border-[#E5E7EB] w-full mb-3.5 mt-3.5"
              onChange={(e) => {
                setheading(e.target.value);
              }}
            />
          </div>
          <div>
            <textarea
              type="text"
              placeholder="Enter Your Task"
              value={task}
              className="pb-50  border-3 rounded-lg border-[#E5E7EB] w-full text-start outline-none resize-none overflow-hidden"
              onChange={(e) => {
                settask(e.target.value);
              }}
            />
          </div>

          <button className="bg-[#444444] w-full mt-7 p-3 rounded-1xl">Add</button>
        </div>

      </form>
      <div className="flex ">
         <div className="min-h-screen w-2 bg-[#E0E0E0] ">

      </div>
      <div className="h-full ">
          <h3 className="text-3xl font-bold  mb-3.5 mt-3.5 ml-2.5 mr-2.5 text-white text-center max-w-[calc(100%-70px)]">Tasks</h3>
        {
          alldetails.map((e, idx) => {
            return <DataNotes heading={e.heading} task={e.task} key={idx} />
          })
        }
      </div>
     

      </div>

    </div>
  );
};

export default SectionBody;
