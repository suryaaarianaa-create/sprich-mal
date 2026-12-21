const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/stt';return handler(req,res)};
