const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/token';return handler(req,res)};
