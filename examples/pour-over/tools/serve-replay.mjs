// Replay provider: answers the agent's real section prompts with the replies
// in REPLAY_DIR (one <section>.txt per section). Logs each call.
import { createServer } from 'node:http';
import { readFileSync, appendFileSync, writeFileSync } from 'node:fs';
const dir = new URL(`file://${process.env.REPLAY_DIR}/`);
const log = new URL(process.env.REPLAY_LOG ? `file://${process.env.REPLAY_LOG}` : './replay-calls.log', import.meta.url);
writeFileSync(log, '');
const server = createServer((req, res) => {
  let body = '';
  req.on('data', (d) => { body += d; });
  req.on('end', () => {
    const prompt = JSON.parse(body).messages[0].content;
    const id = (prompt.match(/You are writing "([a-z]+)"/) || [])[1] || (prompt.includes('You draw the introduction screen') ? 'intro' : undefined);
    let content;
    try { content = readFileSync(new URL(`${id}.txt`, dir), 'utf8'); }
    catch { res.writeHead(404, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message: `no reply for ${id}` } })); return; }
    appendFileSync(log, `${new Date().toISOString()} section=${id} promptChars=${prompt.length} replyChars=${content.length}\n`);
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ choices: [{ message: { content } }] }));
  });
});
server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log(JSON.stringify({ provider: 'custom', credential: 'replay-not-a-key', customEndpoint: `http://127.0.0.1:${port}/v1` }));
});
