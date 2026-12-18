exports.handler=async(event)=>{
  if(event.httpMethod!=='POST')return{statusCode:405,body:'Method not allowed'};
  const apiKey=process.env.RESEND_API_KEY;
  const to=process.env.VISITOR_NOTIFICATION_EMAIL;
  const from=process.env.VISITOR_NOTIFICATION_FROM;
  if(!apiKey||!to||!from)return{statusCode:503,body:'Visitor notifications are not configured'};
  let visit={};
  try{visit=JSON.parse(event.body||'{}')}catch{return{statusCode:400,body:'Invalid request'};}
  const allowedPath=typeof visit.path==='string'?visit.path.slice(0,160):'/';
  const referrer=typeof visit.referrer==='string'?visit.referrer.slice(0,300):'Unknown';
  const timestamp=new Date().toISOString();
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},body:JSON.stringify({from,to,subject:'Portfolio visit · Lingala Rahul',text:'A new session visited your portfolio.\n\nPage: '+allowedPath+'\nReferrer: '+referrer+'\nTime (UTC): '+timestamp+'\n\nNo visitor IP address or personal details are collected.'})});
  if(!response.ok)return{statusCode:502,body:'Notification provider error'};
  return{statusCode:200,body:'Notification sent'};
};