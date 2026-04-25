import { Share2, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { getDaysRemaining } from '../utils/time';
import { getShareText } from '../utils/messages';

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = getShareText(getDaysRemaining());

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ספירה לאחור ליום העצמאות',
          text,
        });
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Button
      onClick={handleShare}
      className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-medium py-3"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 ml-2 text-emerald-400" />
          הועתק!
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4 ml-2" />
          שתף את הספירה לאחור
        </>
      )}
    </Button>
  );
}