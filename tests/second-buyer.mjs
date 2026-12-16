import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';

// Keep the second buyer independent of the order in which fixtures are created.
export async function secondBuyerCookie(version) {
  const origin='http://127.0.0.1:8019';
  const otherPage=await fetch(origin+'/account/');
  const otherToken=(await otherPage.text()).match(/name="csrf" value="([a-f0-9]+)"/)[1];
  const otherLogin=await fetch(origin+'/account/',{
    method:'POST',redirect:'manual',
    headers:{Cookie:otherPage.headers.getSetCookie().at(-1).split(';')[0],'Content-Type':'application/x-www-form-urlencoded'},
    body:new URLSearchParams({csrf:otherToken,action:'register',name:'Second buyer',email:'other-'+randomBytes(8).toString('hex')+'@example.test',password:randomBytes(18).toString('hex'),legal_version:version,accept_privacy:'1'})
  });
  assert.ok(otherLogin.status===302,'independent buyer registered');
  return otherLogin.headers.getSetCookie().at(-1).split(';')[0];
}
