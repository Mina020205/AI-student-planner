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

export default function TaskForm({ open, onOpenChange, task, subjects, onSave }) {
  const [form, setForm] = useState({
    title: '', description: '', subject_id: '', type: 'assignment',
    priority: 'medium', due_date: '', estimated_hours: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        subject_id: task.subject_id || '',
        type: task.type || 'assignment',
        priority: task.priority || 'medium',
        due_date: task.due_date || '',
        estimated_hours: task.estimated_hours || '',
      });
    } else {
      setForm({ title: '', description: '', subject_id: '', type: 'assignment', priority: 'medium', due_date: '', estimated_hours: '' });
    }
  }, [task, open]);

  const handleSave = async () => {
    setSaving(true);
    await onSave({
      ...form,
      estimated_hours: form.estimated_hours ? Number(form.estimated_hours) : undefined,
      status: task?.status || 'todo',
    });
    setSaving(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{task ? 'Izmeni zadatak' : 'Novi zadatak'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Naslov *</Label>
            <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="npr. Završiti domaći iz analize" />
          </div>
          <div>
            <Label>Opis</Label>
            <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Detalji o zadatku..." rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Predmet</Label>
              <Select value={form.subject_id} onValueChange={v => setForm({ ...form, subject_id: v })}>
                <SelectTrigger><SelectValue placeholder="Izaberi" /></SelectTrigger>
                <SelectContent>
                  {subjects.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Tip</Label>
              <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="assignment">Zadatak</SelectItem>
                  <SelectItem value="exam">Ispit</SelectItem>
                  <SelectItem value="project">Projekat</SelectItem>
                  <SelectItem value="reading">Čitanje</SelectItem>
                  <SelectItem value="practice">Vežba</SelectItem>
                  <SelectItem value="other">Ostalo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Prioritet</Label>
              <Select value={form.priority} onValueChange={v => setForm({ ...form, priority: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Nizak</SelectItem>
                  <SelectItem value="medium">Srednji</SelectItem>
                  <SelectItem value="high">Visok</SelectItem>
                  <SelectItem value="urgent">Hitan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Rok *</Label>
              <Input type="date" value={form.due_date} onChange={e => setForm({ ...form, due_date: e.target.value })} />
            </div>
            <div>
              <Label>Procena (h)</Label>
              <Input type="number" min="0" step="0.5" value={form.estimated_hours} onChange={e => setForm({ ...form, estimated_hours: e.target.value })} placeholder="2" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Otkaži</Button>
          <Button onClick={handleSave} disabled={!form.title || !form.due_date || saving} className="bg-indigo-600 hover:bg-indigo-700">
            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {task ? 'Sačuvaj' : 'Dodaj'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}