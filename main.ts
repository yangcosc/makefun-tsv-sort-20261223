import{readFileSync as r,readdirSync as d,writeFileSync as w}from"fs"
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,[n]=d(i)
w(o+"/"+n.slice(0,-2)+"out",`${r(i+"/"+n)}`.slice(0,-1).split`\n`.map((s,j)=>[s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))+"\n",j+1e4,s]).sort().map(a=>a[2]+"\n").join``)
