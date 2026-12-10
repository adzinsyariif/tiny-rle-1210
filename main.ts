q=require('fs'),j=q.readdirSync('/input')[0]
q.writeFileSync(`/output/${j.slice(0,-2)}out`,(q.readFileSync('/input/'+j)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))