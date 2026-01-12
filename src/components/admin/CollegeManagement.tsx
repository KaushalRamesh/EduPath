import React, { useState, useEffect } from 'react';
import { supabase, type College } from '../../lib/supabase';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

export const CollegeManagement: React.FC = () => {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<College>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const { data, error } = await supabase
        .from('colleges')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setColleges(data || []);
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
      name: '',
      location: '',
      city: '',
      state: '',
      distance: '',
      rating: 0,
      courses: [],
      fees: '',
      cutoff: '',
      facilities: [],
      phone: '',
      website: '',
      type: 'Government',
      for_class: '12th',
      stream: 'All',
      category: '',
      established: '',
      accreditation: '',
      placement: '',
      hostel: false,
      scholarships: [],
    });
  };

  const handleEdit = (college: College) => {
    setEditingId(college.id);
    setFormData(college);
  };

  const handleSave = async () => {
    try {
      if (isAdding) {
        const { error } = await supabase.from('colleges').insert([formData]);
        if (error) throw error;
        toast({ title: 'Success', description: 'College added successfully' });
      } else if (editingId) {
        const { error } = await supabase
          .from('colleges')
          .update(formData)
          .eq('id', editingId);
        if (error) throw error;
        toast({ title: 'Success', description: 'College updated successfully' });
      }

      setIsAdding(false);
      setEditingId(null);
      setFormData({});
      fetchColleges();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this college?')) return;

    try {
      const { error } = await supabase.from('colleges').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Success', description: 'College deleted successfully' });
      fetchColleges();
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

  const updateFormField = (field: keyof College, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateArrayField = (field: 'courses' | 'facilities' | 'scholarships', value: string) => {
    const array = value.split(',').map(item => item.trim()).filter(item => item);
    updateFormField(field, array);
  };

  if (loading) {
    return <div className="text-center py-8">Loading colleges...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">College Management</h3>
          <p className="text-gray-600 dark:text-gray-400">Add, edit, or remove colleges</p>
        </div>
        {!isAdding && !editingId && (
          <Button onClick={handleAdd} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add College</span>
          </Button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {isAdding ? 'Add New College' : 'Edit College'}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">College Name *</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => updateFormField('name', e.target.value)}
                placeholder="Enter college name"
              />
            </div>

            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location || ''}
                onChange={(e) => updateFormField('location', e.target.value)}
                placeholder="e.g., Mumbai, Maharashtra"
              />
            </div>

            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={formData.city || ''}
                onChange={(e) => updateFormField('city', e.target.value)}
                placeholder="Enter city"
              />
            </div>

            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                value={formData.state || ''}
                onChange={(e) => updateFormField('state', e.target.value)}
                placeholder="Enter state"
              />
            </div>

            <div>
              <Label htmlFor="distance">Distance</Label>
              <Input
                id="distance"
                value={formData.distance || ''}
                onChange={(e) => updateFormField('distance', e.target.value)}
                placeholder="e.g., 5 km"
              />
            </div>

            <div>
              <Label htmlFor="rating">Rating (0-5)</Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating || 0}
                onChange={(e) => updateFormField('rating', parseFloat(e.target.value))}
              />
            </div>

            <div>
              <Label htmlFor="type">Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => updateFormField('type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Government">Government</SelectItem>
                  <SelectItem value="Aided">Aided</SelectItem>
                  <SelectItem value="Private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="for_class">For Class *</Label>
              <Select
                value={formData.for_class}
                onValueChange={(value) => updateFormField('for_class', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10th">10th</SelectItem>
                  <SelectItem value="12th">12th</SelectItem>
                  <SelectItem value="both">Both</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="stream">Stream</Label>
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
                  <SelectItem value="All">All</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category || ''}
                onChange={(e) => updateFormField('category', e.target.value)}
                placeholder="e.g., Engineering, Medical"
              />
            </div>

            <div>
              <Label htmlFor="fees">Fees</Label>
              <Input
                id="fees"
                value={formData.fees || ''}
                onChange={(e) => updateFormField('fees', e.target.value)}
                placeholder="e.g., ₹50,000/year"
              />
            </div>

            <div>
              <Label htmlFor="cutoff">Cutoff</Label>
              <Input
                id="cutoff"
                value={formData.cutoff || ''}
                onChange={(e) => updateFormField('cutoff', e.target.value)}
                placeholder="e.g., 85%"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone || ''}
                onChange={(e) => updateFormField('phone', e.target.value)}
                placeholder="+91-XXX-XXXXXXX"
              />
            </div>

            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website || ''}
                onChange={(e) => updateFormField('website', e.target.value)}
                placeholder="www.example.com"
              />
            </div>

            <div>
              <Label htmlFor="established">Established</Label>
              <Input
                id="established"
                value={formData.established || ''}
                onChange={(e) => updateFormField('established', e.target.value)}
                placeholder="e.g., 1985"
              />
            </div>

            <div>
              <Label htmlFor="accreditation">Accreditation</Label>
              <Input
                id="accreditation"
                value={formData.accreditation || ''}
                onChange={(e) => updateFormField('accreditation', e.target.value)}
                placeholder="e.g., NAAC A++"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="courses">Courses (comma-separated)</Label>
              <Textarea
                id="courses"
                value={formData.courses?.join(', ') || ''}
                onChange={(e) => updateArrayField('courses', e.target.value)}
                placeholder="B.Tech CSE, B.Tech Mechanical, MBA"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="facilities">Facilities (comma-separated)</Label>
              <Textarea
                id="facilities"
                value={formData.facilities?.join(', ') || ''}
                onChange={(e) => updateArrayField('facilities', e.target.value)}
                placeholder="Library, Lab, Sports Complex, Hostel"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="scholarships">Scholarships (comma-separated)</Label>
              <Textarea
                id="scholarships"
                value={formData.scholarships?.join(', ') || ''}
                onChange={(e) => updateArrayField('scholarships', e.target.value)}
                placeholder="Merit Scholarship, SC/ST Scholarship"
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="placement">Placement Details</Label>
              <Textarea
                id="placement"
                value={formData.placement || ''}
                onChange={(e) => updateFormField('placement', e.target.value)}
                placeholder="Average package, placement rate, etc."
              />
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.hostel || false}
                  onChange={(e) => updateFormField('hostel', e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Hostel Available
                </span>
              </label>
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
        {colleges.map((college) => (
          <div
            key={college.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {college.name}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <p><span className="font-medium">Location:</span> {college.city}, {college.state}</p>
                  <p><span className="font-medium">Type:</span> {college.type}</p>
                  <p><span className="font-medium">Rating:</span> {college.rating}/5</p>
                  <p><span className="font-medium">For:</span> {college.for_class}</p>
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <Button
                  onClick={() => handleEdit(college)}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleDelete(college.id)}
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

        {colleges.length === 0 && !isAdding && (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">No colleges found. Add your first college to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};
