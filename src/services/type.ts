import { Type } from "@google/genai";

export const ResponseSchema =  {
  type:Type.ARRAY,
  items:{
    type: Type.OBJECT,
    properties: {
      id: {
        type: Type.STRING,
      },
      requirement: {
        type: Type.STRING,
      },
      prohibited: {
        type: Type.STRING,
      },
      severity: {
        type: Type.STRING,
      },
    },
    propertyOrdering: [
      "id",
      "requirement",
      "prohibited",
      "severity",
    ],
  },
  
};

export const ViolationSchema = {
  // type:Type.ARRAY,
  // items:{
    type: Type.OBJECT,
        properties: {
      rule_id: {
        type: Type.STRING,
      },
      violation_text: {
        type: Type.STRING,
      },
      explanation: {
        type: Type.STRING,
      },
      severity: {
        type: Type.STRING,
      },
      confidence: {
        type: Type.STRING,
      },
    },
    propertyOrdering: [
      "rule_id",
      "violation_text",
      "explanation",
      "severity",
      "confidence",
    ],
  // }
}