process.env.CHAT_MODEL=process.env.CHAT_MODEL||'gemini-3.5-flash-lite';
process.env.CHAT_FALLBACK_MODEL=process.env.CHAT_FALLBACK_MODEL||'gemini-3.1-flash-lite';
const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/examiner';return handler(req,res)};
