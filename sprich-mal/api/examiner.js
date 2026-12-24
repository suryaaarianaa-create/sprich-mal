const handler=require('../server');
module.exports=(req,res)=>{req.url='/api/examiner';return handler(req,res)};
