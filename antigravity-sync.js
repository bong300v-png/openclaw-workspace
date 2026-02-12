#!/usr/bin/env node
/**
 * Antigravity Manager → OpenClaw Sync Script
 * Với SHORT ALIASES cho dễ gọi
 */

const fs = require('fs');
const path = require('path');

const ANTIGRAVITY_DATA_DIR = '/root/antigravity_data';
const ANTIGRAVITY_PROXY_URL = 'http://127.0.0.1:8045';
const OPENCLAW_CONFIG_PATH = '/root/.openclaw/openclaw.json';

function getAccounts() {
  const accountsPath = path.join(ANTIGRAVITY_DATA_DIR, 'accounts.json');
  const data = JSON.parse(fs.readFileSync(accountsPath, 'utf-8'));
  return data.accounts || [];
}

function getTopModels() {
  return [
    // CLAUDE
    { 
      id: 'claude-opus-4-6-thinking', 
      name: '🔥 Claude Opus 4.6 (Thinking)', 
      alias: 'opus-thinking',
      reasoning: true, 
      input: ['text', 'image'], 
      contextWindow: 200000 
    },
    { 
      id: 'claude-opus-4-6', 
      name: '🔥 Claude Opus 4.6', 
      alias: 'opus',
      reasoning: true, 
      input: ['text', 'image'], 
      contextWindow: 200000 
    },
    { 
      id: 'claude-sonnet-4-5-thinking', 
      name: '⚡ Claude Sonnet 4.5 (Thinking)', 
      alias: 'sonnet-thinking',
      reasoning: true, 
      input: ['text', 'image'], 
      contextWindow: 200000 
    },
    { 
      id: 'claude-sonnet-4-5', 
      name: '⚡ Claude Sonnet 4.5', 
      alias: 'sonnet',
      reasoning: true, 
      input: ['text', 'image'], 
      contextWindow: 200000 
    },
    
    // GEMINI
    { 
      id: 'gemini-3-pro-high', 
      name: '💎 Gemini 3 Pro (High)', 
      alias: 'gemini-pro',
      reasoning: false, 
      input: ['text', 'image'], 
      contextWindow: 1000000 
    },
    { 
      id: 'gemini-3-flash', 
      name: '⚡ Gemini 3 Flash', 
      alias: 'gemini-flash',
      reasoning: false, 
      input: ['text', 'image'], 
      contextWindow: 1000000 
    },
  ];
}

function buildAntigravityProvider(accounts, models) {
  return {
    baseUrl: ANTIGRAVITY_PROXY_URL,
    apiKey: 'sk-thay-doi-key-nay',
    api: 'openai-completions',
    models: models.map(m => ({
      id: m.id,
      name: m.name,
      reasoning: m.reasoning || false,
      input: m.input,
      contextWindow: m.contextWindow
    }))
  };
}

function updateOpenClawConfig() {
  const accounts = getAccounts();
  const models = getTopModels();
  
  console.log(`📦 Accounts: ${accounts.length}`);
  accounts.forEach(acc => {
    console.log(`   ${acc.disabled ? '❌' : '✅'} ${acc.email}`);
  });
  
  console.log(`\n🔧 Syncing ${models.length} models with SHORT ALIASES...`);
  
  const config = JSON.parse(fs.readFileSync(OPENCLAW_CONFIG_PATH, 'utf-8'));
  
  if (!config.models) config.models = {};
  if (!config.models.providers) config.models.providers = {};
  
  config.models.providers.antigravity = buildAntigravityProvider(accounts, models);
  
  if (!config.agents) config.agents = {};
  if (!config.agents.defaults) config.agents.defaults = {};
  if (!config.agents.defaults.models) config.agents.defaults.models = {};
  
  // Remove old antigravity models
  Object.keys(config.agents.defaults.models).forEach(key => {
    if (key.startsWith('antigravity/')) {
      delete config.agents.defaults.models[key];
    }
  });
  
  // Add new top models with aliases at the BEGINNING
  const newModels = {};
  
  models.forEach(m => {
    const fullId = `antigravity/${m.id}`;
    newModels[fullId] = { alias: m.alias };
  });
  
  // Add existing non-antigravity models after
  Object.keys(config.agents.defaults.models).forEach(key => {
    if (!key.startsWith('antigravity/')) {
      newModels[key] = config.agents.defaults.models[key];
    }
  });
  
  config.agents.defaults.models = newModels;
  
  fs.writeFileSync(OPENCLAW_CONFIG_PATH, JSON.stringify(config, null, 2));
  
  console.log(`\n✅ Updated: ${OPENCLAW_CONFIG_PATH}`);
  console.log(`\n🎯 Cách sử dụng (gõ trong Telegram):`);
  models.forEach((m) => {
    console.log(`   /model ${m.alias.padEnd(20)} → ${m.name}`);
  });
  console.log(`\n⚠️  Restart: openclaw gateway restart`);
}

try {
  updateOpenClawConfig();
} catch (error) {
  console.error('❌ Error:', error.message);
  process.exit(1);
}
