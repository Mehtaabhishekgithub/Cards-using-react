import './App.css'
import Card from './components/Card'
import { Bookmark } from 'lucide-react'


const App = () => {
 const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: "$55/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "SDE I",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: "$48/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: "$60/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: "$80/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "4 days ago",
    post: "Frontend Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: "$52/hr",
    location: "London, UK"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Cloud Engineer (Azure)",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: "$58/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "2 days ago",
    post: "AI Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: "$75/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/airbnb.com",
    companyName: "Airbnb",
    datePosted: "6 days ago",
    post: "Data Scientist",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: "$65/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: "$70/hr",
    location: "New York, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com"
,
    companyName: "Adobe",
    datePosted: "9 days ago",
    post: "Software Engineer Intern",
    tag1: "Part-time",
    tag2: "Intern Level",
    payPerHour: "$25/hr",
    location: "Noida, India"
  }
];


 return (
<div className="parent">
{jobOpenings.map(function(elem,idx){

  return <div key ={idx}>
    < Card company ={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} 
  pay={elem.payPerHour} loct ={elem.location}
logo={elem.brandLogo} 
date={elem.datePosted}
/>  </div>
})}
</div>

)
}
export default App
