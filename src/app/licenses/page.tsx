import { licenses } from '@/lib/data';
import { Card } from '@/components/ui/card';

export default function LicensesPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Licenses</h1>
      <div className="space-y-3">
        {licenses.map((l) => (
          <Card key={l.id} className="p-4">
            <div>
              <div className="font-semibold">{l.product}</div>
              <div className="text-sm text-muted-foreground">Type: {l.type}</div>
              <div className="text-sm text-muted-foreground">Expires: {l.expiryDate}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
