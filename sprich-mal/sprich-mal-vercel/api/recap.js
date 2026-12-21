const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/recap';return handler(req,res)};
