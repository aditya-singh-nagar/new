import React from 'react'
import StudentCard from './StudentCard'

const StudentCardContainer = () => {
  let dataList = [
    {id:1 , title : "Math Revision" , subject:"Algebra" , duration:"2h" , priority:"high" ,progress:75 , color:"red" ,imgAdd : "https://media.istockphoto.com/id/1370390878/vector/maths-symbols-icon-set-algebra-or-mathematics-subject-doodle-design-education-and-study.jpg?s=612x612&w=0&k=20&c=EkLmwJ-pitMzxREddNlkg0-8B3hJHVZyp_LqeCeNaRE=" } ,
    {id:2 , title : "physics Quiz" , subject:"Mechanics" , duration:"1h 30min" , priority:"Medium" ,progress:40 ,color:"orange" ,imgAdd: "https://media.licdn.com/dms/image/v2/D5612AQEO2QFsluSvdg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1678680187327?e=2147483647&v=beta&t=EtzFyeo8QNeDW1j8aSw1FDvcNUQ7S71AE3T3j1-ik64"} ,
    {id:3 , title : "Chemistry Notes" , subject:"Organic" , duration:"3h" , priority:"Low" ,progress:90 ,color:"green" , imgAdd:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDqbrwIhRZn196O5ZZpK8eXfx-ISD-pt2m8A&s"} ,
  ]
  return (
    <>
    <div className="container text-center my-1">
       <h1>Study Planner Card list</h1>
      <div className="row">
    {dataList.map((elm,ind)=> <StudentCard elm={elm}/>)}

      </div>
    </div>
    </>
  )
}

export default StudentCardContainer