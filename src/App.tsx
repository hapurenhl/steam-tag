import { SteamGameTag } from '@/components/SteamGameTag';

const GAME_IDS = [730, 570, 10, 271590, 1172470, 620];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Steam Game Tag</h1>
          <p className="text-gray-400">游戏信息展示标签组件</p>
        </div>

        <div className="space-y-4">
          {GAME_IDS.map((appId) => (
            <SteamGameTag
              key={appId}
              appId={appId}
              showDiscountTag={true}
              autoRefresh={false}
              language="zh"
            />
          ))}
        </div>

        <div className="mt-8 p-4 bg-gray-800/50 rounded-xl">
          <h2 className="text-white font-semibold mb-2">使用方法</h2>
          <pre className="text-gray-400 text-sm overflow-x-auto">
{`<SteamGameTag
  appId={730}
  showDiscountTag={true}
  autoRefresh={false}
  language="zh"
/>`}
          </pre>
        </div>

        <div className="mt-4 p-4 bg-gray-800/50 rounded-xl">
          <h2 className="text-white font-semibold mb-2">组件属性</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li><span className="text-gray-300">appId</span>: 游戏的 Steam App ID（必填）</li>
            <li><span className="text-gray-300">showDiscountTag</span>: 是否显示折扣标签（默认 true）</li>
            <li><span className="text-gray-300">autoRefresh</span>: 是否自动刷新价格（默认 false）</li>
            <li><span className="text-gray-300">refreshInterval</span>: 刷新间隔（毫秒，默认 300000）</li>
            <li><span className="text-gray-300">language</span>: 语言（'zh' | 'en'，默认 'zh'）</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;