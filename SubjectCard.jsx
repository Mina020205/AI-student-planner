import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

const COLORS = ['#6366f1', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6'];

export default function SubjectForm({ open, onOpenChange, subject, onSave }) {
  const [form, setForm] = useState({ name: '', professor: '', color: '#6366f1', difficulty: 'medium', notes: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (subject) {
      setForm({
        name: subject.name || '',
        professor: subject.professor || '',
        color: subject.color || '#6366f1',
        difficulty: subject.difficulty || 'medium',
        notes: subject.notes || '',
      });
    } else {
      setForm({ name: '', professor: '', color: '#6366f1', difficulty: 'medium', notes: '' });
    }
  }, [subject, open]);

  const handleSave = async () => {
    setSaving(true);
    await onSave(form);
    setSaving(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{subject ? 'Izmeni predmet' : 'Novi predmet'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Naziv predmeta *</Label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="npr. Matematika 1" />
          </div>
          <div>
            <Label>Profesor</Label>
            <Input value={form.professor} onChange={e => setForm({ ...form, professor: e.target.value })} placeholder="prof. dr Petar Petrović" />
          </div>
          <div>
            <Label>Težina</Label>
            <Select value={form.difficulty} onValueChange={v => setForm({ ...form, difficulty: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Lako</SelectItem>
                <SelectItem value="medium">Srednje</SelectItem>
                <SelectItem value="hard">Teško</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Boja</Label>
            <div className="flex gap-2 mt-1">
              {COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setForm({ ...form, color: c })}
                  className={`w-8 h-8 rounded-full transition-all ${form.color === c ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110' : 'hover:scale-105'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <div>
            <Label>Beleške</Label>
            <Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Dodatne napomene..." rows={2} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Otkaži</Button>
          <Button onClick={handleSave} disabled={!form.name || saving}>
            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {subject ? 'Sačuvaj' : 'Dodaj'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}