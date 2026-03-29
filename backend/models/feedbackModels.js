const mongoose = require('mongoose');
const feedbackSchema = new mongoose.Schema({
  
  CourseName : {
    type: String,
    required : true
  },
  Comments : {
     type : String,
     required: true
  },
  Duration: {
    type: String,
    default: "3 Months"
  },
  Rating : {
    type: String,
    required : true
  }
})

module.exports = mongoose.model("Feedback" ,feedbackSchema )