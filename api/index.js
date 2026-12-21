import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serverModule = require('../server/dist/server.js');
const app = serverModule.default || serverModule.app || serverModule;

export default app;
