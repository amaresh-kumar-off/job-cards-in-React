import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./components/Card";
import User from "./components/User";


const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/LY2taOaJ164Exo29kfHpylmKkov2r0ZQx1tBlpuDi_s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjYv/MTM1LzMyMC9zbWFs/bC9tZXRhLXNvY2lh/bC1tZWRpYS1zeW1i/b2wtbG9nby1kZXNp/Z24taWxsdXN0cmF0/aW9uLWZyZWUtdmVj/dG9yLmpwZw",
    companyName: "Meta",
    jobTitle: "Frontend Developer",
    datePosted: "3 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/1DamicmryBv61bYz_nDeyCY2u21kd8c54w8qkb2cLgA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jcnlz/dGFscG5nLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/NS9pYm0tbG9nby5w/bmc",
    companyName: "IBM",
    jobTitle: "Backend Engineer",
    datePosted: "1 week ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/HynJsVSOfj_EuhXkf3C6IzhWVxvmkP0IzhjwAb-iLHU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hbWF6/b24tbG9nby1wcmlu/dGVkLXBhcGVyLW1v/bnRyZWFsLWNhbmFk/YS1mZWJydWFyeS1i/bHVlLWFtZXJpY2Fu/LWVsZWN0cm9uaWMt/Y29tbWVyY2UtY2xv/dWQtY29tcHV0aW5n/LWNvbXBhbnktODc0/Nzg1NTEuanBn",
    companyName: "Amazon",
    jobTitle: "Full Stack Developer",
    datePosted: "2 weeks ago",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$52/hour",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/SvYhh57H6EzpiXWzVTbBf9Mfb8tyj-XnTHm-MtzxV3o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9saDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tLy1P/VFFLajdkeDNrdi10/cXJ3TGRDaEZaTlhh/ZlNTQlZ5bU1MQWo4/enBkZXdKbXc3RzNQ/ZlA2RUY5dDRDM3dt/LTlvRV84UEdRVWEw/VWtiajRfQnFZRWx5/eDdJclItTFlPMW5q/c2Q9ZTM2NS1wYS1u/dS1ydy1zMA",
    companyName: "Atlassian",
    jobTitle: "UI/UX Designer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Gujrat, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/kcwUNFQXnhfIN8R_IcdMTWqvnE5qdZmvcIxvLigMHK4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dmVjdG9ybG9nby56/b25lL2xvZ29zL2dv/b2dsZS9nb29nbGUt/dGlsZS5zdmc",
    companyName: "Google",
    jobTitle: "Frontend Engineer",
    datePosted: "4 weeks ago",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Surat, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/mI6gV1DDfxvA-4qWFAf3szJEhKupsnMuK2qP51k1i0g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjEv/NDk2LzMyMi9zbWFs/bC9taWNyb3NvZnQt/c29mdHdhcmUtYnJh/bmQtbG9nby1zeW1i/b2wtd2l0aC1uYW1l/LWRlc2lnbi1pbGx1/c3RyYXRpb24td2l0/aC1ibGFjay1iYWNr/Z3JvdW5kLWZyZWUt/dmVjdG9yLmpwZw",
    companyName: "Microsoft",
    jobTitle: "Backend Developer",
    datePosted: "8 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hour",
    location: "Lucknow, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/BvIZF3cId3uCRdoOTTKZ4yu2rPVWb9UPewy2mIZR6iI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hcHBs/ZS1sb2dvLXdoaXRl/LWNvbG9yLWJyYW5k/LWZyb250LXN0b3Jl/LWxhcy12ZWdhcy0x/MjA0NDYwMzAuanBn",
    companyName: "Apple",
    jobTitle: "Mobile App Developer",
    datePosted: "10 weeks ago",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Varansi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Gd1jCXZpmbF-zttq06i6BHBRG8SBudfPqpRppr-LtMw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzBlLzdk/LzE5LzBlN2QxOWEw/NGRkNDgyZTU2YTQz/NmU2OTg1NDk0M2Uy/LmpwZw",
    companyName: "Campus",
    jobTitle: "React Developer",
    datePosted: "6 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$64/hour",
    location: "Bhopal, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Z6oldK-oTnZhVDhuXRVSgdAI0dY9GyxWeg91xOYqyn4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L01x/WmFnOEM0ZURUUmFY/WFZRUlNuUlcuanBn",
    companyName: "Tesla",
    jobTitle: "Backend Engineer",
    datePosted: "9 weeks ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$47/hour",
    location: "Uttarkhand, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/5aTZazNTGl0zACCEvuJYgZtfREoyYemnaAzUF54QEVI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NWNhZmVhZTBkNjJk/OWU0MTYzZDE1NDUv/Njg2NTYzMzRiOTcx/NzU1ODg5MDg2NWM1/X3dwMTQ4MTg4MjYu/YXZpZg",
    companyName: "Netflix",
    jobTitle: "Frontend Developer",
    datePosted: "2 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$72/hour",
    location: "Deoria, India"
  }
];




  return (
    <div className="parent">

 
  {jobOpenings.map(function(elem){

    return  <Card  company={elem.companyName}
                   post={elem.datePosted}
                   job={elem.jobTitle}
                   tag1={elem.tag1}
                     tag2    ={elem.tag2}
                  pay={elem.pay}
                  location={elem.location}
   logo={elem.brandLogo}


    />
  })}

        


    </div>
  );
};

export default App;
