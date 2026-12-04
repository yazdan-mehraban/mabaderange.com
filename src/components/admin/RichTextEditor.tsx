"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export function RichTextEditor({
  name,
  defaultHtml = "",
  label = "محتوا",
}: {
  name: string;
  defaultHtml?: string;
  label?: string;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: defaultHtml || "<p></p>",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          "prose-fa min-h-48 max-w-none rounded-b-[0.85rem] border border-t-0 border-border bg-surface px-4 py-3 focus:outline-none",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    const input = document.getElementById(`${name}-hidden`) as HTMLInputElement | null;
    if (!input) return;
    const sync = () => {
      input.value = editor.getHTML();
    };
    sync();
    editor.on("update", sync);
    return () => {
      editor.off("update", sync);
    };
  }, [editor, name]);

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={`${name}-hidden`}>
        {label}
      </label>
      <div className="overflow-hidden rounded-[0.85rem]">
        <div className="flex flex-wrap gap-1 rounded-t-[0.85rem] border border-border bg-[#efe9dc]/60 p-2">
          <ToolbarButton
            label="پررنگ"
            onClick={() => editor?.chain().focus().toggleBold().run()}
          />
          <ToolbarButton
            label="ایتالیک"
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          />
          <ToolbarButton
            label="عنوان"
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          />
          <ToolbarButton
            label="فهرست"
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          />
        </div>
        <EditorContent editor={editor} />
      </div>
      <input id={`${name}-hidden`} type="hidden" name={name} defaultValue={defaultHtml} />
    </div>
  );
}

function ToolbarButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium hover:border-turquoise"
      onClick={onClick}
    >
      {label}
    </button>
  );
}
