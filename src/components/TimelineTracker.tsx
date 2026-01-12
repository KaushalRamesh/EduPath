import { useState, useEffect } from 'react';
import { Calendar, ExternalLink, ArrowLeft, Loader2, Bell } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase, TimelineEvent } from '@/lib/supabase';

interface TimelineTrackerProps {
  onBack?: () => void;
}

export const TimelineTracker: React.FC<TimelineTrackerProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTimelineEvents();
  }, []);

  async function fetchTimelineEvents() {
    try {
      setLoading(true);
      const { data, error: supabaseError } = await supabase
        .from('timeline_events')
        .select('*')
        .order('exam_date', { ascending: true });

      if (supabaseError) throw supabaseError;

      setEvents(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching timeline events:', err);
      setError('Failed to load timeline events');
      // Load fallback hardcoded events
      setEvents(getDefaultEvents());
    } finally {
      setLoading(false);
    }
  }

  function getDefaultEvents(): TimelineEvent[] {
    return [
      {
        id: 1,
        title: 'JEE Main Registration',
        description: 'Joint Entrance Examination (Main) registration for engineering colleges',
        category: 'Engineering',
        registration_date: 'Dec 15, 2024',
        exam_date: '2025-01-22',
        link: 'https://jeemain.nta.nic.in/',
        status: 'upcoming'
      },
      {
        id: 2,
        title: 'NEET 2025 Registration',
        description: 'National Eligibility cum Entrance Test for medical colleges',
        category: 'Medical',
        registration_date: 'Dec 9, 2024',
        exam_date: '2025-05-04',
        link: 'https://neet.nta.nic.in/',
        status: 'upcoming'
      },
      {
        id: 3,
        title: 'CBSE Board Exams',
        description: 'Central Board of Secondary Education annual examinations',
        category: 'Board Exams',
        registration_date: 'Jan 2025',
        exam_date: '2025-02-01',
        link: 'https://www.cbse.gov.in/',
        status: 'upcoming'
      },
      {
        id: 4,
        title: 'CLAT 2025 Registration',
        description: 'Common Law Admission Test for National Law Universities',
        category: 'Law',
        registration_date: 'Dec 2024',
        exam_date: '2025-12-01',
        link: 'https://consortiumofnlus.ac.in/',
        status: 'upcoming'
      },
      {
        id: 5,
        title: 'NIFT 2025 Entrance Exam',
        description: 'National Institute of Fashion Technology exam for design programs',
        category: 'Design',
        registration_date: 'Nov 2024',
        exam_date: '2025-01-12',
        link: 'https://www.nift.ac.in/',
        status: 'ongoing'
      },
      {
        id: 6,
        title: 'CUET 2025 Registration',
        description: 'Common University Entrance Test for central universities',
        category: 'University',
        registration_date: 'Dec 2024',
        exam_date: '2025-05-15',
        link: 'https://cuet.samarth.ac.in/',
        status: 'upcoming'
      }
    ];
  }

  const categories = ['All', 'Engineering', 'Medical', 'Law', 'Design', 'Board Exams', 'University'];

  const filteredEvents = selectedCategory === 'All'
    ? events
    : events.filter(event => event.category === selectedCategory);

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      'Engineering': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
      'Medical': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
      'Law': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
      'Design': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
      'Board Exams': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
      'University': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'ongoing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      default:
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100';
    }
  };

  return (
    <section className="py-12 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center mb-8">
          {onBack && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Timeline Tracker
            </h1>
            <p className="text-slate-600 dark:text-slate-300">
              Important dates and deadlines for entrance exams and admissions
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            <span className="ml-2 text-slate-600 dark:text-slate-300">Loading events...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 mb-6">
            <CardContent className="pt-6">
              <p className="text-red-800 dark:text-red-100">{error}</p>
              <p className="text-sm text-red-700 dark:text-red-200 mt-2">Showing default events instead.</p>
            </CardContent>
          </Card>
        )}

        {/* Events List */}
        {!loading && filteredEvents.length > 0 && (
          <div className="space-y-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow dark:border-slate-700">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-slate-900 dark:text-white mb-2">
                        {event.title}
                      </CardTitle>
                      <CardDescription className="text-slate-600 dark:text-slate-300">
                        {event.description}
                      </CardDescription>
                    </div>
                    <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
                      <Badge className={getCategoryColor(event.category)}>
                        {event.category}
                      </Badge>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Calendar className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Registration</p>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {event.registration_date || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Calendar className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Exam Date</p>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {event.exam_date ? new Date(event.exam_date).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <ExternalLink className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Official Link</p>
                        {event.link && (
                          <a
                            href={event.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
                          >
                            Visit Website →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No Events State */}
        {!loading && filteredEvents.length === 0 && (
          <Card className="border-dashed dark:border-slate-700">
            <CardContent className="pt-12 pb-12 text-center">
              <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                No events found in this category
              </p>
            </CardContent>
          </Card>
        )}

        {/* Important Notes */}
        <Card className="mt-8 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <CardTitle className="text-blue-900 dark:text-blue-100">Important Notes</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
              <li>• Dates are subject to change. Always verify with official websites</li>
              <li>• Register early to avoid last-minute technical issues</li>
              <li>• Keep all required documents ready before starting registration</li>
              <li>• Save application numbers and passwords securely</li>
              <li>• Check eligibility criteria carefully before applying</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
