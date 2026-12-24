const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/health';return handler(req,res)};
