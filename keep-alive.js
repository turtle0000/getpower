const fs = require('fs');
const path = require('path');

// 載入環境變數
function loadEnv() {
  const envPath = path.join(__dirname, '.env.local');
  if (!fs.existsSync(envPath)) {
    console.warn('.env.local file not found. Using process.env.');
    return process.env;
  }
  const envContent = fs.readFileSync(envPath, 'utf8');
  const env = { ...process.env };
  envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.slice(1, -1);
      }
      env[key] = value;
    }
  });
  return env;
}

async function run() {
  const env = loadEnv();
  
  // 官網專案的 Supabase URL (專案 ID: ursztwhjnyanvzqquhke)
  const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL || 'https://ursztwhjnyanvzqquhke.supabase.co';
  const supabaseAnonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseAnonKey) {
    console.error('\n❌ 找不到 NEXT_PUBLIC_SUPABASE_ANON_KEY 環境變數！');
    console.log('請確保您的 .env.local 檔案中有設定此變數。');
    console.log('（如果您本地尚未拉取環境變數，可以在終端機執行 `vercel env pull` 拉取專案變數）\n');
    process.exit(1);
  }

  console.log(`\n📡 正在連線至 Supabase 資料庫: ${supabaseUrl}`);

  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/app_sync?select=id&limit=1`, {
      method: 'GET',
      headers: {
        'apikey': supabaseAnonKey,
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`伺服器回應錯誤: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    console.log('✅ 成功：已成功 ping 到 Supabase，資料庫保持活躍狀態！');
    console.log('資料庫回應數據:', data);
  } catch (error) {
    console.error('❌ 失敗：連線至 Supabase 時發生錯誤：', error.message);
  }
}

run();
