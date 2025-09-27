const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  shortDescription: {
    type: String,
    required: true,
    maxlength: 200
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  
   images: [{
    type: String,
    required: true
  }],
  files: [{
    name: String,
    url: String,
    size: Number,
    type: String
  }],
  links: [String],
  demoUrl: String,
  githubUrl: String,
  documentationUrl: String,


  technologies: [{
    type: String,
    required: true
  }],
  category: {
    type: String,
    enum: ['mobile-app', 'website', 'web-app', 'desktop'],
    required: true
  },
  type: {
    type: String,
    enum: ['app', 'website'],
    required: true
  },
  images: [{
    type: String
  }],
  demoVideo: {
    type: String
  },
  sourceCode: {
    type: String
  },
  documentation: {
    type: String
  },
  features: [{
    type: String
  }],
  requirements: [{
    type: String
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'sold'],
    default: 'active'
  },
  salesCount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: Number,
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);