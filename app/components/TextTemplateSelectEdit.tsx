
interface TextTemplate {
  id: string;
  text: string;
}

export default function TextTemplateSelectEdit(props: {
  templates: TextTemplate[];
  selectedTemplateId: string;
}) {
    const { templates, selectedTemplateId } = props;
    const selectedTemplate = templates.find(t => t.id === selectedTemplateId);

    return (
        <>
            <div>
                <label htmlFor="template" className="mb-3 block text-sm font-semibold text-zinc-100">
                    Selecionar Modelo de Texto
                </label>
                <select
                    id="template"
                    value={selectedTemplateId}
                    onChange={(e) => {
                        const id = e.target.value;
                        const template = templates.find(t => t.id === id);
                        if (template) {
                            // Handle template selection
                        }
                    }}
                    className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
                >
                    <option value="">Selecione um modelo</option>
                    {templates.map((template) => (
                        <option key={template.id} value={template.id}>
                            {template.text}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="templateText" className="mb-3 block text-sm font-semibold text-zinc-100">
                    Texto do Modelo
                </label>
                <textarea
                    id="templateText"
                    value={selectedTemplate?.text || ""}
                    onChange={(e) => {
                        // Handle text area changes
                    }}
                    className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition duration-150 ease-in-out focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
                />

            </div>
        </>
    );
}