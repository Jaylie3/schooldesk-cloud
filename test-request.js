(async ()=>{
  const res = await fetch('http://localhost:3001/api/tickets/create',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({title:'node test',description:'desc',priority:'low',category:'other',userId:'u1'})
  });
  console.log(res.status, await res.text());
})();