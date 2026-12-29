import { clearCookie } from '../_auth.js';export async function onRequestPost(){return new Response('Logged out',{status:200,headers:{'Set-Cookie':clearCookie(),'Cache-Control':'no-store'}})}
