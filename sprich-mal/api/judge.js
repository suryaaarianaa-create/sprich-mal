const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/judge';return handler(req,res)};
