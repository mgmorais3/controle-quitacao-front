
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
        <div className="space-y-6">
            <div>
                <label htmlFor="template" className="mb-3 block text-sm font-semibold text-slate-100">
                    Selecionar modelo de texto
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
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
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
                <label htmlFor="templateText" className="mb-3 block text-sm font-semibold text-slate-100">
                    Texto do modelo
                </label>
                <textarea
                    id="templateText"
                    value={selectedTemplate?.text || ""}
                    onChange={(e) => {
                        // Handle text area changes
                    }}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition duration-150 ease-in-out focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
            </div>
        </div>
    );
}