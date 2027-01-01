import {createHash} from "node:crypto";
import {build} from "esbuild";
import {writeFileSync,readFileSync} from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const jsx={bundle:true,jsx:"automatic",define:{"process.env.NODE_ENV":'"production"'}};
await build({...jsx,entryPoints:["src/client.tsx"],minify:true,outfile:"site.js",legalComments:"eof"});
const server=await build({...jsx,stdin:{contents:'import Page from "./src/page"; import {defaults} from "./src/profile"; import {renderToString} from "react-dom/server"; export default {body:renderToString(<Page/>),defaults}',loader:"tsx",resolveDir:process.cwd()},write:false,platform:"node",format:"cjs"});
const temp={exports:{}};
new Function("module","exports","require",server.outputFiles[0].text)(temp,temp.exports,require);
const {body,defaults:p}=temp.exports.default;
const escape=s=>s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const html='<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(p.brand+" | "+p.name+" — "+p.role)+'</title><meta name="description" content="'+escape(p.intro)+'"><link rel="icon" href="./favicon.svg"><link rel="stylesheet" href="./site.css"><script>try{if(localStorage.getItem("portfolio-color")==="light")document.documentElement.dataset.theme="light"}catch{}<\/script></head><body><div id="root">'+body+'</div><script defer src="./site.js"><\/script></body></html>';
writeFileSync("site.css",["globals","work","chat"].map(n=>readFileSync("src/"+n+".css","utf8")).join("\n"));

const version = file => createHash("sha256").update(readFileSync(file)).digest("hex").slice(0,12);
writeFileSync("index.html",html.replace('href="./site.css"', 'href="./site.css?v='+version('site.css')+'"').replace('src="./site.js"', 'src="./site.js?v='+version('site.js')+'"'));
