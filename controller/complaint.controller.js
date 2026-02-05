let complaints=[];
let idcounter=1;

export const getAllComplaints=(req,res)=>{
    res.json(complaints);
}

export const createComplaint=(req,res)=>{
    const {title,description}=req.body;

    const newComplaint={
        id: idcounter++,
        title,
        description,
        status: "open"
    }

    complaints.push(newComplaint);
    res.json(newComplaint);
}

export const resolveComplaint=(req,res)=>{
    //console.log("PUT controller HIT");
    const id=parseInt(req.params.id);
    const complaint=complaints.find(c=>c.id===id);
    complaint.status="resolved";
    return res.json(complaint);
}

export const deleteComplaint=(req,res)=>{
    const id=parseInt(req.params.id);
    complaints=complaints.filter(c=>c.id!=id);
    res.json("Complaint Deleted")
}