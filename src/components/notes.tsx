"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FilePenIcon, TrashIcon } from "lucide-react";
import { useLocalStorage } from "@/lib/use-local-storage";
import { title } from "process";

type Note = {
    id: number;
    title: string;
    content: string;
};

const sampleNotes: Note[] = [
    { id: 1, title: "Grocery List", content: "Milk, Eggs, Bread, Apple" },
    { id: 2, title: "Meeting Notes", content: "Discuss timeline and assign tasks" },
    { id: 3, title: "App Idea", content: "Make a sample notes app with clean UI" },
];

export default function NoteApp() {
    const [notes, setNotes] = useLocalStorage<Note[]>("notes", sampleNotes);
    const [form, setForm] = useState({title: "", content: ""});
    const [editId, setEditId] = useState<number | null>(null);
    const [mounted, setmounted] = useState(false);

    useEffect(() => setmounted(true), []);
    if (!mounted) return null;

    const handleSave = () => {
        if (!form.title.trim() || !form.content.trim()) return;
        if (editId) {
            setNotes(notes.map((n) => (n.id === editId ? { ...n, ...form} : n)));
            setEditId(null);
        }
        else {
            const newNote = {id: Date.now(), ...form};
            setNotes([...notes, newNote]);
        }
        setForm({title: "", content: ""});
    };

    const handleEdit = (id: number) => {
        const note = notes.find((n) => n.id === id);
        if (note) {
            setForm({ title: note.title, content: note.content });
            setEditId(id);
        }
    };

    const handleDelete = (id: number) => setNotes(notes.filter((n) => n.id !== id));

    return (
        <div className="flex flex-col h-screen bg-background text-foreground">
            <header className="bg-muted p-4 shadow">
                <h1 className="text-2xl font-bold text-center">My Notes</h1>
            </header>

            <main className="flex-1 p-4 overflow-auto">
                <div className="mb-6">
                    <input
                        placeholder="Note title" 
                        value={form.title}
                        onChange={(e) => setForm({...form, title: e.target.value})}
                        className="w-full border rounded-md p-2 focus:ring-1 focus:ring-primary"
                    />
                    <textarea 
                        placeholder="Write your note..."
                        rows={4}
                        value={form.content}
                        onChange={(e) => setForm({...form, content: e.target.value})}
                        className="mt-2 w-full border rounded-md p-2 focus;ring-1 focus:ring-primary"
                    />
                    <Button onClick={handleSave} className="mt-2">
                        {editId ? "Update Note" : "Add Note"}
                    </Button>
                </div>

                <div className="grid gap-4">
                    {notes.map((note) => (
                        <Card key={note.id} className="p-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-semibold">{note.title}</h2>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="icon" onClick={() => handleEdit(note.id)}>
                                            <FilePenIcon className="w-4 h-4" />
                                        </Button>

                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(note.id)}>
                                            <TrashIcon className="w-4 h-4" />
                                        </Button>
                                    </div>               
                            </div>
                            <p className="mt-2 text-muted-foreground">{note.content}</p>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
} 