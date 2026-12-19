"use client";

export default function QuickActions({ onAction }) {
  const actions = [
    {
      label: "Explore projects",
      type: "text",
      text: "Show me Ibtasam's top projects and highlight FlavorAI.",
    },
    {
      label: "Evaluate job fit",
      type: "text",
      text: "We need a Full Stack Engineer skilled in Next.js, TypeScript, NestJS, PostgreSQL, Drizzle ORM, Docker, and LangGraph. How strong is Ibtasam's fit?",
    },
    {
      label: "Core tech stack",
      type: "text",
      text: "What is Ibtasam's verified tech stack?",
    },
    {
      label: "বাংলায় জানুন",
      type: "text",
      text: "Ibtasam er skills ar project gulo niye banglay short e bolo",
    },
  ];

  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={() => onAction(action)}
          className="rounded-lg border border-white/10 bg-[#18181b] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}
