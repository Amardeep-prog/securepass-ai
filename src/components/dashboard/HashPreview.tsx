import { useEffect, useState } from 'react';
import { Hash } from 'lucide-react';
import Card from './Card';
import { generateHash } from '../../lib/hashing';

export default function HashPreview({ password }: { password: string }) {
  const [hash, setHash] = useState('');

  useEffect(() => {
    let active = true;
    if (!password) {
      setHash('');
      return;
    }
    generateHash('SHA256', password).then((h) => {
      if (active) setHash(h);
    });
    return () => {
      active = false;
    };
  }, [password]);

  return (
    <Card title="Hash Preview · SHA-256" icon={<Hash className="h-4 w-4" />} accent="#00e5ff">
      <p className="mono break-all rounded-lg bg-black/30 px-3 py-2.5 text-[11px] leading-relaxed text-[#00e5ff]/80">
        {hash || '—'}
      </p>
    </Card>
  );
}
