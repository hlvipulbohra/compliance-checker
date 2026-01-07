import { config } from "dotenv"
config();
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY,});
import { ResponseSchema, ViolationSchema } from './type'

export interface Rule {
  id: string;
  requirement: string;
  prohibited: string;
  severity: string;
}

export interface Violation {
  rule_id: string;
  violation_text: string;
  explanation: string;
  severity: string;
  confidence: number;
}



export async function extractRules(policyText: string) {
  const prompt = `
Extract explicit compliance rules as structured JSON.

Policy:
${policyText}
`;

  const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
  config: {
    responseMimeType: "application/json",
    responseJsonSchema: ResponseSchema,
  },
  });
  
  
  
  
// console.log(response.text);
return response.text;
}


export async function evaluateChunk(
  rules: any[],
  // rules: Rule[],
  text: string
){

const prompt = `
Given rules:
${JSON.stringify(rules)}

Check website content and detect violations.


Website text:
${text}
`;
  const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
  config: {
    responseMimeType: "application/json",
    responseJsonSchema: ViolationSchema,
  },
  });
  
  
  
  
console.log(response.text);
return response.text;
}