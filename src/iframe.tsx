import { createRoot } from 'react-dom/client';
import { SteamGameTag } from '@/components/SteamGameTag';
import './index.css';

const urlParams = new URLSearchParams(window.location.search);
const appId = parseInt(urlParams.get('id') || '730');
const lang = urlParams.get('lang') === 'en' ? 'en' : 'zh';

document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.backgroundColor = '#1b2838';

function IframeApp() {
  return (
    <SteamGameTag
      appId={appId}
      language={lang}
      showDiscountTag={true}
      autoRefresh={false}
    />
  );
}

createRoot(document.getElementById('root')!).render(<IframeApp />);