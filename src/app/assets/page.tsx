import { devices } from '@/lib/data';
import { Card } from '@/components/ui/card';

export default function AssetsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Assets</h1>
      <div className="space-y-3">
        {devices.map((d) => (
          <Card key={d.id} className="p-4">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{d.model}</div>
                <div className="text-sm text-muted-foreground">SN: {d.serialNumber}</div>
                <div className="text-sm text-muted-foreground">Status: {d.status}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
