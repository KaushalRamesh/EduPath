import React, { useState, useEffect } from 'react';
import { supabase, type CareerPath } from '../../lib/supabase';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

export const CareerPathManagement: React.FC = () => {
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<CareerPath>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchCareerPaths();
  }, []);

  const fetchCareerPaths = async () => {
    try {
      const { data, error } = await supabase
        .from('career_paths')
        .select('*')
        .order('stream', { ascending: true });

      if (error) throw error;
      setCareerPaths(data || []);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({
      stream: '',
      title: '',
      description: '',
      key_subjects: [],
      career_options: [],
      top_colleges: [],
    });
  };

  const handleEdit = (careerPath: CareerPath) => {
    setEditingId(careerPath.id);
    setFormData(careerPath);
  };

  const handleSave = async () => {
    try {
      if (isAdding) {
        const { error } = await supabase.from('career_paths').insert([formData]);
        if (error) throw error;
        toast({ title: 'Success', description: 'Career path added successfully' });
      } else if (editingId) {
        const { error } = await supabase
          .from('career_paths')
          .update(formData)
          .eq('id', editingId);
        if (error) throw error;
        toast({ title: 'Success', description: 'Career path updated successfully' });
      }

      setIsAdding(false);
      setEditingId(null);
      setFormData({});
      fetchCareerPaths();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this career path?')) return;

    try {
      const { error } = await supabase.from('career_paths').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Success', description: 'Career path deleted successfully' });
      fetchCareerPaths();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({});
  };

  const updateFormField = (field: keyof CareerPath, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateArrayField = (
    field: 'key_subjects' | 'career_options' | 'top_colleges',
    value: string
  ) => {
    const array = value
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item);
    updateFormField(field, array);
  };

  if (loading) {
    return <div className="text-center py-8">Loading career paths...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Career Path Management</h3>
          <p className="text-gray-600 dark:text-gray-400">Add, edit, or remove career path information</p>
        </div>
        {!isAdding && !editingId && (
          <Button onClick={handleAdd} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Career Path</span>
          </Button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {isAdding ? 'Add New Career Path' : 'Edit Career Path'}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="stream">Stream *</Label>
              <Select
                value={formData.stream}
                onValueChange={(value) => updateFormField('stream', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select stream" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Science">Science</SelectItem>
                  <SelectItem value="Commerce">Commerce</SelectItem>
                  <SelectItem value="Arts">Arts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title || ''}
                onChange={(e) => updateFormField('title', e.target.value)}
                placeholder="e.g., Science Stream"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => updateFormField('description', e.target.value)}
                placeholder="Brief description of this career path"
                rows={3}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="key_subjects">Key Subjects (comma-separated)</Label>
              <Textarea
                id="key_subjects"
                value={formData.key_subjects?.join(', ') || ''}
                onChange={(e) => updateArrayField('key_subjects', e.target.value)}
                placeholder="Physics, Chemistry, Mathematics, Biology"
                rows={2}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="career_options">Career Options (comma-separated)</Label>
              <Textarea
                id="career_options"
                value={formData.career_options?.join(', ') || ''}
                onChange={(e) => updateArrayField('career_options', e.target.value)}
                placeholder="Engineering, Medicine, Research, Data Science"
                rows={3}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="top_colleges">Top Colleges (comma-separated)</Label>
              <Textarea
                id="top_colleges"
                value={formData.top_colleges?.join(', ') || ''}
                onChange={(e) => updateArrayField('top_colleges', e.target.value)}
                placeholder="IIT, AIIMS, NIT, BITS"
                rows={2}
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button onClick={handleSave} className="flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save</span>
            </Button>
            <Button onClick={handleCancel} variant="outline" className="flex items-center space-x-2">
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </Button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {careerPaths.map((careerPath) => (
          <div
            key={careerPath.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-medium">
                    {careerPath.stream}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {careerPath.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {careerPath.description}
                </p>
                <div className="space-y-2 text-sm">
                  {careerPath.key_subjects && careerPath.key_subjects.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Key Subjects: </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {careerPath.key_subjects.join(', ')}
                      </span>
                    </div>
                  )}
                  {careerPath.career_options && careerPath.career_options.length > 0 && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Career Options: </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {careerPath.career_options.slice(0, 5).join(', ')}
                        {careerPath.career_options.length > 5 && '...'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <Button
                  onClick={() => handleEdit(careerPath)}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleDelete(careerPath.id)}
                  variant="destructive"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {careerPaths.length === 0 && !isAdding && (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">
              No career paths found. Add your first career path to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
