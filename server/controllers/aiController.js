import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";
// controller for ending a resume's summary using ai
// POST: /api/ai/genhance-pro-sum


export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent) {
            return res.status(400).json({ message: "User content is required" });
        }
        const response = await ai.chat.completions.create(
            {
                model: process.env.OPENAI_MODEL,
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful assistant for enhancing resume's professional summary. You will be given a professional summary and you need to enhance it by making it more concise, clear and impactful. You should also try to use more action verbs and quantify the achievements if possible. The enhanced professional summary should be no more than 3 sentences long.",
                    },
                    {
                        role: "user",
                        content: userContent,
                    },
                ],
            });
        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({ enhancedContent });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// controller for ending a resume's job description 
//POST: /api/ai/enhance-job-desc

export const enhanceJobDescription = async (req, res) => {
    try {
        const { userContent } = req.body;

        if (!userContent) {
            return res.status(400).json({ message: "User content is required" });
        }
        const response = await ai.chat.completions.create(
            {
                model: process.env.OPENAI_MODEL,
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful assistant for enhancing resume's job description. You will be given a job description and you need to enhance it by making it more concise, clear and impactful. You should also try to use more action verbs and quantify the achievements if possible. The enhanced job description should be no more than 5 sentences long.",
                    },
                    {
                        role: "user",
                        content: userContent,
                    },
                ],
            });
        const enhancedContent = response.choices[0].message.content;
        return res.status(200).json({ enhancedContent });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// controller for uploading a resume to the database
// POST: /api/ai/upload-resume

export const uploadResume = async (req, res) => {
    try {

        const { resumeText, title } = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({ message: "Resume text and title are required" });
        }

        const systemPrompt = "You are an expert AI Agent to extract data from resume."

        const userPrompt = `Extract the following information from the resume: ${resumeText}
        
        Provide the extracted information in the following JSON format:

        {
         professional_summary:{type: String, default: ''},
    skills: [{type: String}],
    personal_info: {
        image:{type: String, default:''},
        full_name:{type: String, default:''},
        profession:{type: String, default:''},
        email:{type: String, default:''},
        phone:{type: String, default:''},
        location:{type: String, default:''},
        linkedin:{type: String, default:''},
        website:{type: String, default:''},
    },
    experience: [
        {
            company: {type: String},
            company: {type: String},
            company: {type: String},
            company: {type: String},
            company: {type: String},
            company: {type: String},
        }
    ],
    projects:[
        {
            name: {type: String},
           type: {type: String},
            description: {type: String},
        }
    ],
    eduation:[
        {
           institution: {type: String},
            degree: {type: String},
            field: {type: String},
           graduation_date: {type: String},
            gpa: {type: String},
        }
    ],
    }
    `;

        const response = await ai.chat.completions.create(
            {
                model: process.env.OPENAI_MODEL,
                messages: [
                    {
                        role: "system",
                        content: systemPrompt,
                    },
                    {
                        role: "user",
                        content: userPrompt,
                    },
                ],
                response_format: {
                    type: "json_object"
                }
            });
        const extractedData = response.choices[0].message.content;
        const parsedData = JSON.parse(extractedData);
        const newResume = await Resume.create({ userId, title, ...parsedData });

        res.json({ resumeId: newResume._id });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}