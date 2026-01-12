import { useState, useEffect } from 'react';
import { supabase, TimelineEvent } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = ['Engineering', 'Medical', 'Law', 'Design', 'Board Exams', 'University'] as const;
const STATUSES = ['upcoming', 'ongoing', 'completed'] as const;

export default function TimelineManagement() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Engineering' as typeof CATEGORIES[number],
    registration_date: '',
    exam_date: '',
    link: '',
    status: 'upcoming' as typeof STATUSES[number],
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    try {
      const { data, error } = await supabase
        .from('timeline_events')
        .select('*')
        .order('exam_date', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (err) {
      console.error('Error fetching events:', err);
      toast.error('Failed to load timeline events');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.title || !formData.exam_date) {
      toast.error('Title and exam date are required');
      return;
    }

    try {
      if (editingId) {
        const { error } = await supabase
          .from('timeline_events')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
        toast.success('Timeline event updated successfully');
      } else {
        const { error } = await supabase
          .from('timeline_events')
          .insert([formData]);

        if (error) throw error;
        toast.success('Timeline event created successfully');
      }

      resetForm();
      fetchEvents();
    } catch (err) {
      console.error('Error saving event:', err);
      toast.error('Failed to save timeline event');
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Are you sure you want to delete this event?')) return;

    try {
      const { error } = await supabase
        .from('timeline_events')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Timeline event deleted');
      fetchEvents();
    } catch (err) {
      console.error('Error deleting event:', err);
      toast.error('Failed to delete timeline event');
    }
  }

  function resetForm() {
    setFormData({
      title: '',
      description: '',
      category: 'Engineering',
      registration_date: '',
      exam_date: '',
      link: '',
      status: 'upcoming',
    });
    setEditingId(null);
    setIsFormOpen(false);
  }

  function handleEdit(event: TimelineEvent) {
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      registration_date: event.registration_date,
      exam_date: event.exam_date,
      link: event.link,
      status: event.status,
    });
    setEditingId(event.id);
    setIsFormOpen(true);
  }

  if (loading) {
    return <div className="text-center py-8">Loading timeline events...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Timeline Management</h2>
        {!isFormOpen && (
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        )}
      </div>

      {/* Form */}
      {isFormOpen && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>{editingId ? 'Edit' : 'Create'} Timeline Event</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetForm}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., JEE Main Registration"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Event description"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as typeof CATEGORIES[number] })}
                    className="w-full px-3 py-2 border border-input rounded-md dark:bg-slate-800 dark:border-slate-700"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="status">Status *</Label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof STATUSES[number] })}
                    className="w-full px-3 py-2 border border-input rounded-md dark:bg-slate-800 dark:border-slate-700"
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="registration_date">Registration Date</Label>
                  <Input
                    id="registration_date"
                    type="text"
                    value={formData.registration_date}
                    onChange={(e) => setFormData({ ...formData, registration_date: e.target.value })}
                    placeholder="e.g., Dec 15, 2024"
                  />
                </div>

                <div>
                  <Label htmlFor="exam_date">Exam Date *</Label>
                  <Input
                    id="exam_date"
                    type="date"
                    value={formData.exam_date}
                    onChange={(e) => setFormData({ ...formData, exam_date: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="link">Official Link</Label>
                <Input
                  id="link"
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit">
                  {editingId ? 'Update' : 'Create'} Event
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Events List */}
      <div className="space-y-3">
        {events.length === 0 ? (
          <Card>
            <CardContent className="pt-8 pb-8 text-center text-slate-500">
              No timeline events yet. Create one to get started.
            </CardContent>
          </Card>
        ) : (
          events.map((event) => (
            <Card key={event.id} className="dark:border-slate-700">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-2 py-1 rounded">
                        {event.category}
                      </span>
                      <span className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 px-2 py-1 rounded">
                        {event.status}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {new Date(event.exam_date).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(event)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(event.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
