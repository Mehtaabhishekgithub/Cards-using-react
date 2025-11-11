import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  console.log(props.company);
  return (
    <div className="Card">
  <div className="top">
    <img src={props.logo} alt=" " />
    <button> Save <Bookmark size={13} /> </button>
  </div>
     <div className="centre">
<h3>{props.company} <span>{props.date}</span></h3>
<h2> {props.post} </h2>
<div className="tag">
  <h4>{props.tag1}</h4>
  <h4>{props.tag2}</h4>
</div>
  </div>
     <div className="bottom">
      <div>
        <h3>{props.pay}</h3>
          <p>{props.loct} </p>
      </div>
     <button>Apply now</button>
    </div>
</div>
  )
}

export default Card 
