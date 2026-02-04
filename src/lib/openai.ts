import OpenAi from 'openai'
import { GoogleGenerativeAI } from "@google/generative-ai";
import axios from 'axios';

export const openai = new OpenAi({
  apiKey: process.env.OPEN_AI_KEY,
})

export const genAI = new GoogleGenerativeAI("AIzaSyAk4DUWQ6S4hvC1n5G7aDxAW2VvO089i6w");

// pages/api/list-models.js
