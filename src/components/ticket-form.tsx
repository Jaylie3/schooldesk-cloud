"use client";

import { useState } from 'react';
import { users, devices, licenses } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';

export function TicketForm({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('other');
  const [deviceId, setDeviceId] = useState('');
  const [licenseId, setLicenseId] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedUser = users.find(u => u.email === email);
  const userDevices = selectedUser?.devices?.map(id => devices.find(d => d.id === id)).filter(Boolean) || [];
  const userLicenses = selectedUser?.licenses?.map(id => licenses.find(l => l.id === id)).filter(Boolean) || [];

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !title || !description) {
      setError('Please fill in all required fields');
      return;
    }
    setError(null);

    setLoading(true);
    try {
      const res = await fetch('/api/tickets/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          priority,
          category,
          userId: selectedUser?.id || `user-${email}`,
          userEmail: email,
          deviceId: deviceId || undefined,
          licenseId: licenseId || undefined,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error('ticket creation failed', res.status, text);
        setError(text || `Server error: ${res.status}`);
        return;
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error('network error creating ticket', err);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Create Ticket</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded">{error}</div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1">Your Email *</label>
          <Input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="your.email@school.edu"
            required 
          />
          {selectedUser && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">✓ Found: {selectedUser.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <Input 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g., WiFi not connecting"
            required 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description *</label>
          <Textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Describe your issue in detail..."
            required 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="hardware">Hardware</option>
              <option value="software">Software</option>
              <option value="network">Network</option>
              <option value="account">Account</option>
              <option value="license">License</option>
              <option value="other">Other</option>
            </Select>
          </div>
        </div>

        {selectedUser && (
          <>
            {userDevices.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-1">Device (Auto-linked)</label>
                <Select value={deviceId} onChange={(e) => setDeviceId(e.target.value)}>
                  <option value="">None</option>
                  {userDevices.map(device => device && (
                    <option key={device.id} value={device.id}>{device.model} - {device.serialNumber}</option>
                  ))}
                </Select>
              </div>
            )}

            {userLicenses.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-1">License (Auto-linked)</label>
                <Select value={licenseId} onChange={(e) => setLicenseId(e.target.value)}>
                  <option value="">None</option>
                  {userLicenses.map(license => license && (
                    <option key={license.id} value={license.id}>{license.product}</option>
                  ))}
                </Select>
              </div>
            )}
          </>
        )}

        <div className="flex gap-2 pt-4">
          <Button 
            type="submit" 
            disabled={loading || !email}
            className="cursor-pointer"
          >
            {loading ? 'Creating...' : 'Create Ticket'}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer">
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
