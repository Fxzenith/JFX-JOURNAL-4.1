'use client';
import React, { useState } from 'react';
import Notes from '@/components/Notes';
import { Note } from '@/lib/types';

const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to My Notes!',
    content: 'This is your first note. You can edit it, add more notes, and organize your thoughts.',
    date: new Date().toISOString(),
    tags: ['getting-started', 'welcome'],
    color: 'yellow',
    isPinned: true,
  },
];

const NotesPage = () => {
  const [notes, setNotes] = useState<Note[]>(initialNotes);

  const handleUpdateNotes = (updatedNotes: Note[]) => {
    setNotes(updatedNotes);
    // Here you would typically save the notes to a database or local storage
  };

  // For now, we'll assume dark mode is false.
  // In a real app, you'd get this from a theme provider.
  const isDarkMode = false; 

  return (
    <div className="h-full w-full">
      <Notes
        isDarkMode={isDarkMode}
        notes={notes}
        onUpdateNotes={handleUpdateNotes}
      />
    </div>
  );
};

export default NotesPage;
