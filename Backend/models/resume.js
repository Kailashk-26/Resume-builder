import mongoose from "mongoose";

const resumeSchema= new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    title:{type:String,default:"Untitled Resume"},
    public:{type:Boolean,default:false},
    template:{type:String,default:"classic"},
    accent_color:{type:String,default:"#000000"},
    professional_summary:{type:String,default:""},
    personal_info:{
        image:{type:String,default:""},
        full_name:{type:String,default:""},
        profession:{type:String,default:""},
        phone:{type:String,default:""},
        location:{type:String,default:""},
        linkedin:{type:String,default:""},
        website:{type:String,default:""},
    },
    experience:[{
        company:{type:String},
        position:{type:String},
        start_date:{type:String},
        end_date:{type:String},
        description:{type:String},
        is_current:{type:Boolean},
    }],
    education:[
        {
        institution:{type:String},
        course:{type:String},
        field:{type:String},
        gpa:{type:String},
        graduation_date:{type:String},
        }
    ],
    project:[
        {
        name:{type:String},
        Type:{type:String},
        description:{type:String},
        }
    ],
    skills:[{type:String}],
    
},{timestamps:true,minimize:false})

const Resume= mongoose.model('Resume',resumeSchema)

export default Resume