import React, { useState, useEffect } from 'react';
import { supabase, type AptitudeQuestion } from '../../lib/supabase';
import { Plus, Edit, Trash2, Save, X, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

export const AptitudeManagement: React.FC = () => {
  const [questions, setQuestions] = useState<AptitudeQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<AptitudeQuestion>>({});
  const [selectedClass, setSelectedClass] = useState<'10th' | '12th'>('10th');
  const { toast } = useToast();

  useEffect(() => {
    fetchQuestions();
  }, [selectedClass]);

  const fetchQuestions = async () => {
    try {
      const { data, error } = await supabase
        .from('aptitude_questions')
        .select('*')
        .eq('class_level', selectedClass)
        .order('order_index', { ascending: true });

      if (error) throw error;
      setQuestions(data || []);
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
      class_level: selectedClass,
      question: '',
      options: ['', '', '', ''],
      stream_map: ['Science', 'Commerce', 'Arts', 'Arts'],
      order_index: questions.length + 1,
    });
  };

  const handleEdit = (question: AptitudeQuestion) => {
    setEditingId(question.id);
    setFormData(question);
  };

  const handleSave = async () => {
    try {
      // Validate
      if (!formData.question || formData.options?.some(opt => !opt)) {
        toast({
          title: 'Validation Error',
          description: 'Please fill in all fields',
          variant: 'destructive',
        });
        return;
      }

      if (isAdding) {
        const { error } = await supabase.from('aptitude_questions').insert([formData]);
        if (error) throw error;
        toast({ title: 'Success', description: 'Question added successfully' });
      } else if (editingId) {
        const { error } = await supabase
          .from('aptitude_questions')
          .update(formData)
          .eq('id', editingId);
        if (error) throw error;
        toast({ title: 'Success', description: 'Question updated successfully' });
      }

      setIsAdding(false);
      setEditingId(null);
      setFormData({});
      fetchQuestions();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this question?')) return;

    try {
      const { error } = await supabase.from('aptitude_questions').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Success', description: 'Question deleted successfully' });
      fetchQuestions();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleReorder = async (question: AptitudeQuestion, direction: 'up' | 'down') => {
    const currentIndex = questions.findIndex(q => q.id === question.id);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === questions.length - 1)
    ) {
      return;
    }

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    const otherQuestion = questions[newIndex];

    try {
      // Swap order_index values
      await supabase
        .from('aptitude_questions')
        .update({ order_index: otherQuestion.order_index })
        .eq('id', question.id);

      await supabase
        .from('aptitude_questions')
        .update({ order_index: question.order_index })
        .eq('id', otherQuestion.id);

      fetchQuestions();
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

  const updateFormField = (field: keyof AptitudeQuestion, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...(formData.options || [])];
    newOptions[index] = value;
    updateFormField('options', newOptions);
  };

  const updateStreamMap = (index: number, value: string) => {
    const newStreamMap = [...(formData.stream_map || [])];
    newStreamMap[index] = value;
    updateFormField('stream_map', newStreamMap);
  };

  if (loading) {
    return <div className="text-center py-8">Loading questions...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Aptitude Question Management</h3>
          <p className="text-gray-600 dark:text-gray-400">Add, edit, or remove aptitude test questions</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={selectedClass} onValueChange={(val: '10th' | '12th') => setSelectedClass(val)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10th">Class 10th</SelectItem>
              <SelectItem value="12th">Class 12th</SelectItem>
            </SelectContent>
          </Select>
          {!isAdding && !editingId && (
            <Button onClick={handleAdd} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Question</span>
            </Button>
          )}
        </div>
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {isAdding ? 'Add New Question' : 'Edit Question'}
          </h4>

          <div className="space-y-4">
            <div>
              <Label htmlFor="question">Question *</Label>
              <Textarea
                id="question"
                value={formData.question || ''}
                onChange={(e) => updateFormField('question', e.target.value)}
                placeholder="Enter the question"
                rows={3}
              />
            </div>

            <div className="space-y-3">
              <Label>Options and Stream Mapping *</Label>
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Input
                      value={formData.options?.[index] || ''}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                    />
                  </div>
                  <div>
                    <Select
                      value={formData.stream_map?.[index]}
                      onValueChange={(value) => updateStreamMap(index, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Maps to stream" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Science">Science</SelectItem>
                        <SelectItem value="Commerce">Commerce</SelectItem>
                        <SelectItem value="Arts">Arts</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Label htmlFor="order">Order Index</Label>
              <Input
                id="order"
                type="number"
                value={formData.order_index || 1}
                onChange={(e) => updateFormField('order_index', parseInt(e.target.value))}
                min={1}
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
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm font-medium">
                    Q{index + 1}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    Order: {question.order_index}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {question.question}
                </h4>
                <div className="space-y-2">
                  {question.options.map((option, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-500 dark:text-gray-400 w-24">
                        Option {idx + 1}:
                      </span>
                      <span className="text-gray-700 dark:text-gray-300 flex-1">{option}</span>
                      <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded text-xs">
                        → {question.stream_map[idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col space-y-2 ml-4">
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleReorder(question, 'up')}
                    variant="outline"
                    size="sm"
                    disabled={index === 0}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleReorder(question, 'down')}
                    variant="outline"
                    size="sm"
                    disabled={index === questions.length - 1}
                  >
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleEdit(question)}
                    variant="outline"
                    size="sm"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleDelete(question.id)}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {questions.length === 0 && !isAdding && (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">
              No questions found for {selectedClass}. Add your first question to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
