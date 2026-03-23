/* =========================================================
   DIGITALSY — shared/utils.js
   Utility functions available to every page
   ========================================================= */
"use strict";

/* ── Password hashing (SHA-256 via WebCrypto) ─────────────
   Returns a hex string. Always await this.                */
async function hashPassword(plain) {
  const encoded = new TextEncoder().encode(plain);
  const hashBuf = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(hashBuf))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

/* ── Admin account helpers ───────────────────────────────*/

/** Return all admin accounts stored in localStorage */
function getAdmins() {
  return lsGet('dg_admins') || [];
}

/** Check if at least one admin account exists */
function adminExists() {
  return getAdmins().length > 0;
}

/** Verify username + plain password against stored admins.
 *  Returns the matched admin object or null.              */
async function verifyAdmin(username, plainPass) {
  const admins = getAdmins();
  const hashed = await hashPassword(plainPass);
  return admins.find(a => a.username === username && a.passHash === hashed) || null;
}

/** Save a new admin (hashes password before storing).
 *  Returns false if username already taken.              */
async function createAdmin(username, plainPass, createdBy) {
  const admins = getAdmins();
  if (admins.find(a => a.username === username)) return false;
  const passHash = await hashPassword(plainPass);
  admins.push({
    username,
    passHash,
    createdBy: createdBy || 'setup',
    createdAt: new Date().toISOString(),
    id: 'ADM-' + Math.random().toString(36).substr(2, 6).toUpperCase()
  });
  lsSet('dg_admins', admins);
  return true;
}

/* ── Toast Notification ──────────────────────────────────*/
function showToast(msg, type = 'info') {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.style.cssText = `
      position:fixed;bottom:24px;left:50%;
      transform:translateX(-50%) translateY(100px);
      padding:13px 28px;border-radius:999px;
      font-family:inherit;font-weight:700;font-size:0.88rem;
      box-shadow:0 8px 30px rgba(0,0,0,0.18);z-index:9999;
      transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
      white-space:nowrap;pointer-events:none;
    `;
    document.body.appendChild(toast);
  }
  const palette = {
    info:    ['#1A1D3A','#fff'],
    success: ['#22C55E','#fff'],
    error:   ['#EF4444','#fff'],
    warning: ['#F59E0B','#1A1D3A'],
  };
  const [bg, color] = palette[type] || palette.info;
  Object.assign(toast.style, { background: bg, color });
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
  }, 3200);
}

/* ── Session helpers ─────────────────────────────────────*/
function saveSession(user) {
  sessionStorage.setItem('dg_session', JSON.stringify(user));
}
function getSession() {
  try { return JSON.parse(sessionStorage.getItem('dg_session')); }
  catch { return null; }
}
function clearSession() {
  sessionStorage.removeItem('dg_session');
}

/* ── Route guard ─────────────────────────────────────────*/
function requireRole(role, redirectTo) {
  const user = getSession();
  if (!user || user.role !== role) {
    window.location.href = redirectTo;
  }
  return user;
}

/** Guard for admin pages — checks sessionStorage admin flag */
function requireAdmin() {
  const admin = sessionStorage.getItem('dg_admin_user');
  if (!admin) window.location.href = 'login.html';
  try { return JSON.parse(admin); }
  catch { window.location.href = 'login.html'; }
}

/* ── Avatar fallback ─────────────────────────────────────*/
function avatarUrl(name, bg = '5B6AF0') {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&size=150`;
}

/* ── Read file as base64 ─────────────────────────────────*/
function readFileAsBase64(inputEl, callback) {
  if (!inputEl?.files?.[0]) return;
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(inputEl.files[0]);
}

/* ── Escape HTML ─────────────────────────────────────────*/
function escapeHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(String(str)));
  return d.innerHTML;
}

/* ── localStorage helpers ────────────────────────────────*/
function lsGet(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { return null; }
}
function lsSet(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

/* ── Get all users of a given role ───────────────────────*/
function getAllByRole(role) {
  const results = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key === 'forum_messages' || key === 'dg_admins') continue;
    const item = lsGet(key);
    if (item && item.role === role) results.push(item);
  }
  return results;
}

/* ── Logout ──────────────────────────────────────────────*/
function logout() {
  clearSession();
  window.location.href = '../index.html';
}
