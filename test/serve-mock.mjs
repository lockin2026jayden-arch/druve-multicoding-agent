// Runs the test mock provider as a standalone process so the end-to-end demo
// can drive the REAL `druve dev test` runner (which resolves its provider from
// DRUVE_DEV_PROVIDER) instead of calling handleMessage in-process.
//
//   node test/serve-mock.mjs [scenario]
//
// Prints the DRUVE_DEV_PROVIDER JSON on stdout, then stays up.
import { startMockProvider } from './mock-provider.mjs';

const scenario = process.argv[2] ?? 'healthy';
const mock = await startMockProvider({ scenario });
console.log(JSON.stringify(mock.providerConfig));
process.on('SIGTERM', () => mock.close().then(() => process.exit(0)));
process.on('SIGINT', () => mock.close().then(() => process.exit(0)));
