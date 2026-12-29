import test from 'node:test'; import assert from 'node:assert';
import { digest, secretAudit } from './agent.mjs';
test('digest sorts + counts',()=>{const d=digest([{name:'B',at:'2027-01-10',prize:'x'},{name:'A',at:'2027-01-02',prize:'y'}],new Date('2027-01-01'));assert.match(d[0],/A/);});
test('secret audit passes clean env, fails dirty',()=>{assert.match(secretAudit({PATH:'/bin'}).verdict,/PASS/);assert.match(secretAudit({GITHUB_TOKEN:'x'}).verdict,/FAIL/);});
