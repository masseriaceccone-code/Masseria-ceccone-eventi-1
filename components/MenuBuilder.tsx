
import React from 'react';
import { Course } from '../types';
import { Plus, Trash2, GripVertical, ChevronRight } from 'lucide-react';

interface MenuBuilderProps {
  courses: Course[];
  onUpdate: (courses: Course[]) => void;
}

export const MenuBuilder: React.FC<MenuBuilderProps> = ({ courses, onUpdate }) => {
  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      title: 'Nuova Portata',
      items: ['']
    };
    onUpdate([...courses, newCourse]);
  };

  const removeCourse = (id: string) => {
    onUpdate(courses.filter(c => c.id !== id));
  };

  const updateCourseTitle = (id: string, title: string) => {
    onUpdate(courses.map(c => c.id === id ? { ...c, title } : c));
  };

  const addItem = (courseId: string) => {
    onUpdate(courses.map(c => c.id === courseId ? { ...c, items: [...c.items, ''] } : c));
  };

  const updateItem = (courseId: string, itemIndex: number, text: string) => {
    onUpdate(courses.map(c => {
      if (c.id === courseId) {
        const newItems = [...c.items];
        newItems[itemIndex] = text;
        return { ...c, items: newItems };
      }
      return c;
    }));
  };

  const removeItem = (courseId: string, itemIndex: number) => {
    onUpdate(courses.map(c => {
      if (c.id === courseId) {
        return { ...c, items: c.items.filter((_, i) => i !== itemIndex) };
      }
      return c;
    }));
  };

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        {courses.map((course, cIndex) => (
          <div key={course.id} className="group relative bg-stone-50 border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-3 flex-grow">
                <span className="text-amber-600 font-serif italic font-bold text-lg">#{cIndex + 1}</span>
                <input
                  type="text"
                  value={course.title}
                  onChange={(e) => updateCourseTitle(course.id, e.target.value)}
                  className="bg-transparent border-b-2 border-transparent hover:border-stone-300 focus:border-amber-500 text-xl font-serif font-semibold text-stone-800 outline-none w-full transition-colors"
                />
              </div>
              <button 
                onClick={() => removeCourse(course.id)}
                className="p-2 text-stone-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {course.items.map((item, iIndex) => (
                <div key={iIndex} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateItem(course.id, iIndex, e.target.value)}
                    placeholder="Descrizione piatto..."
                    className="flex-grow bg-white border border-stone-100 px-4 py-2 rounded-lg outline-none focus:ring-1 focus:ring-amber-500 text-stone-700"
                  />
                  <button 
                    onClick={() => removeItem(course.id, iIndex)}
                    className="p-1 text-stone-300 hover:text-red-400 transition-colors"
                    disabled={course.items.length === 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addItem(course.id)}
                className="flex items-center gap-2 text-sm text-stone-500 hover:text-amber-600 mt-2 font-medium transition-colors"
              >
                <Plus className="w-4 h-4" /> Aggiungi riga alla portata
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addCourse}
        className="w-full py-4 border-2 border-dashed border-stone-300 rounded-2xl text-stone-500 hover:border-amber-500 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold flex items-center justify-center gap-2"
      >
        <Plus className="w-6 h-6" /> Aggiungi Nuova Uscita (Portata)
      </button>
    </div>
  );
};
