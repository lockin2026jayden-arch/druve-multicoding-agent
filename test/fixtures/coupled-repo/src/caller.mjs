import { fetchUser } from './api.mjs';

export function getUser(opts) {
  return fetchUser(opts.id);
}
