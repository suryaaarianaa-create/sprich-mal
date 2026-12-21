const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/tts';return handler(req,res)};
