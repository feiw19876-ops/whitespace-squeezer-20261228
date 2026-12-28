import{readFileSync}from'fs';
const s=readFileSync(process.argv[2],'utf8');
process.stdout.write(s.replace(/[ \t]+/g,' ').replace(/^ | $/gm,''));
