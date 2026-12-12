import fs from 'fs/promises';
import path from 'path';

const LOG_FILE = path.join(process.cwd(), 'logs', 'app.log');

async function folderLog() {
    try {
        await fs.access(path.dirname(LOG_FILE));
    } catch {
        await fs.mkdir(path.dirname(LOG_FILE), { recursive: true });
    }
}

async function log(level, message, context = {}){
    await folderLog();

    const timestamp = new Date().toISOString();

    const contextSTR = Object.keys(context).length > 0 
    ? ` | Context: ${JSON.stringify(context)}` 
    : '';

    const logEntry = `[${timestamp}] ${level.toUpperCase()} -  ${message} ${contextSTR}\n` 

    try{
        await fs.appendFile(LOG_FILE, logEntry, 'utf8')
    } catch (err) {
        console.error('Gagal menulis log:', err.message);
    }
}

const logger = {
    info: (msg, ctx) => log('info', msg, ctx),
    warn: (msg, ctx) => log('warn', msg, ctx),
    error: (msg, ctx) => log('error', msg, ctx)
}

export default logger;