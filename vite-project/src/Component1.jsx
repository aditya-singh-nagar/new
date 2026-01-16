import React from 'react'

const Component1 = ({elm:{id,title , subject ,duration ,priority ,progress,color,imgAdd}}) => {
  return (
    
    
            <div className= {`text-center `}> <br></br>
            <img src={imgAdd} alt="" /> <br></br>
                <h3>Id : {id} </h3> <br></br>
                <h2>Title : {title}</h2><br></br>
                <h2>Subject : {subject}</h2> <br></br>
                <h2>duration : {duration}</h2> <br></br>
                <h2>priority : <span className={color}>{priority}</span>
                </h2> <br></br>
                <h2>progress : {progress}</h2> <br></br> 

            </div>
     
     
  )
}

export default Component1