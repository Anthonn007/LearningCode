const {execFile, spawn} = require('node:child_process');
const {promisify} = require('node:util');
const {randomUUID, randomBytes} = require('node:crypto');
const fs = require('node:fs');
if (!fs.existsSync('backend/DevPathAcademy.Api/bin/Debug/net8.0/DevPathAcademy.Api.dll')) {
  throw new Error('Compila la API antes de ejecutar esta prueba.');
}
const run = promisify(execFile);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const root = process.cwd();
const name = 'devpath-sql-test-' + randomUUID().slice(0,8);
const token = randomBytes(32).toString('hex');
const pass = 'T!a9' + randomBytes(18).toString('hex');
const url = 'http://127.0.0.1:18884';
const source = fs.readFileSync('database/001_accounts_progress.sql','utf8');
const docker = (args,options) => run('docker',args,{windowsHide:true,...options});
let api, runner, created = false;
async function ready(check, max, label) {
  for(let i=0;i<max;i++) {
    try { if(await check()) return; } catch(error) { if(i===max-1) console.error(String(error.cause?.code ?? error.code ?? '')); }
    await delay(400);
  }
  throw Error(label + ' no respondió.');
}
async function sqlQuery(args) {
  await docker(['exec','-e','SQLCMDPASSWORD',name,'/opt/mssql-tools18/bin/sqlcmd','-S','localhost','-U','sa','-C','-b',...args],{env:{...process.env,SQLCMDPASSWORD:pass},timeout:5000});
  return true;
}
(async()=>{
  try {
    const image=(await docker(['image','inspect','node:22-bookworm-slim','--format','{{.Id}}'])).stdout.trim();
    await docker(['run','--detach','--name',name,'--publish','127.0.0.1:11433:1433','--env','MSSQL_SA_PASSWORD',
      '--env','ACCEPT_EULA=Y','--env','MSSQL_PID=Developer','--env','MSSQL_MEMORY_LIMIT_MB=1536',
      'mcr.microsoft.com/mssql/server:2022-latest'],{env:{...process.env,MSSQL_SA_PASSWORD:pass},timeout:30000});
    created=true;
    console.log('SQL Server temporal iniciado.');
    await ready(()=>sqlQuery(['-Q','SELECT 1']),100,'SQL Server');
    await sqlQuery(['-Q','CREATE DATABASE DevPath;']);
    await sqlQuery(['-d','DevPath','-Q',source]);
    console.log('Esquema de pruebas aplicado.');
    runner=spawn('node',['code-runner/src/server.js'],{cwd:root,env:{...process.env,DEVPATH_RUNNER_TOKEN:token,DEVPATH_RUNNER_IMAGE:image},stdio:'inherit',windowsHide:true});
    api=spawn('dotnet',['backend/DevPathAcademy.Api/bin/Debug/net8.0/DevPathAcademy.Api.dll'],{cwd:root,env:{...process.env,
      ASPNETCORE_ENVIRONMENT:'Development',ASPNETCORE_URLS:url,Logging__LogLevel__Default:'Warning',
      ConnectionStrings__Learning:'Server=127.0.0.1,11433;Database=DevPath;User ID=sa;Password='+pass+';Encrypt=True;TrustServerCertificate=True',
      Runner__Token:token},stdio:'inherit',windowsHide:true});
    await ready(async()=> (await fetch(url+'/api/health')).ok,60,'API');
    await ready(async()=> (await fetch('http://127.0.0.1:4174/internal/runs',{method:'POST'})).status===401,30,'Servicio de ejecución');
    const {stdout,stderr}=await run('node',['--test','tests/api.test.mjs'],{env:{...process.env,DEVPATH_TEST_URL:url,DEVPATH_TEST_ACCOUNTS:'1'},timeout:180000});
    console.log(stdout);
    if(stderr) console.error(stderr);
  } finally {
    runner?.kill(); api?.kill();
    if(created) await docker(['rm','--force',name],{timeout:20000});
  }
})().catch(error=>{console.error(error.stdout || error.message);process.exitCode=1;});
