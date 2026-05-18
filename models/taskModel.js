
const mongoose = require('mongoose');
const { time } = require('node:console');
const { type } = require('node:os');
const { title } = require('node:process');
const { string } = require('prop-types');
const { Schema } = mongoose;

const taskSchema = new Schema(
    title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 25,
        },
    description: {
        type : String,
        required : false,
        maxlength : 50,
    },
    status: {
        type : String,
        required : false,
        default : "pending"
    },
    createdAt :{
        type : time
    },
    
    {
        timestamps: true,
    }
    

);
module.exports = mongoose.model('task', taskSchema);