// node bouw.js [uitvoerbestand]: voegt basis.html en alle thema/*.js samen
const fs=require('fs'),p=require('path'),d=p.join(__dirname,'thema');
const th=fs.readdirSync(d).filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(p.join(d,f),'utf8').trim()).join('\n\n');
const uit=process.argv[2]||p.join(__dirname,'..','index.html');
fs.writeFileSync(uit,fs.readFileSync(p.join(__dirname,'basis.html'),'utf8').replace('/*THEMAS*/',()=>'/* ===== Tekeningen per thema ===== */\n'+th));
console.log('gebouwd:',uit);
