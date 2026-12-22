import{readFileSync as r,readdirSync as d,writeFileSync as w}from"fs"
let e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",n=d(i)[0]
w((e.MAKEFUN_OUTPUT_DIR||"/output")+"/"+n.slice(0,-3)+".out",r(i+"/"+n,"utf8").slice(0,-1).split("\n").map(s=>[s.split("\t")[1].replace(/\d+/g,m=>m.replace(/^0+/,"").padStart(100,0)),s]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]).map(a=>a[1]).join("\n")+"\n")
