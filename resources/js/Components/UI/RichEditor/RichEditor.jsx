import { ListItemNode, ListNode } from "@lexical/list";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { TabIndentationPlugin } from "@lexical/react/LexicalTabIndentationPlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";

import { ToolbarPlugin } from "./ToolbarPlugin";

const theme = {
    heading: {
        h1: "mb-2 text-3xl font-bold",
        h2: "mb-2 text-2xl font-bold",
        h3: "mb-1 text-xl font-semibold",
    },

    paragraph: "my-0",

    quote: "my-2 border-l-4 [border-left-style:solid] border-zinc-300 pl-4 italic text-zinc-500 dark:border-zinc-600 dark:text-zinc-400",

    text: {
        bold: "font-bold",
        italic: "italic",
        underline: "underline",
        strikethrough: "line-through",
        code: "rounded bg-black/20 px-1 py-0.5 font-mono text-sm text-orbit-accent",
    },

    list: {
        nested: {
            listitem: "list-none",
        },
        ol: "my-2 ml-6 list-decimal",
        ul: "my-2 ml-6 list-disc",
        listitem: "my-1",
        listitemChecked:
            'relative my-1 list-none pl-7 line-through opacity-70 before:absolute before:left-0 before:top-1 before:flex before:h-4 before:w-4 before:items-center before:justify-center before:rounded before:bg-orbit-accent before:text-[10px] before:text-white before:content-["✓"]',
        listitemUnchecked:
            'relative my-1 list-none pl-7 before:absolute before:left-0 before:top-1 before:h-4 before:w-4 before:rounded before:border before:border-orbit-border before:content-[""]',
    },
};

export default function RichEditor({
    value,
    onChange,
    namespace = "RichEditor",
}) {
    const initialConfig = {
        namespace,
        theme,

        editorState: value || undefined,

        onError(error) {
            console.error(error);
        },

        nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode],
    };

    return (
        <LexicalComposer initialConfig={initialConfig}>
            <div className="flex w-full flex-col overflow-hidden rounded-xl border border-orbit-border bg-orbit-input">
                <ToolbarPlugin />

                <div className="relative">
                    <RichTextPlugin
                        contentEditable={
                            <ContentEditable
                                className="h-96 overflow-y-auto p-4 text-orbit-light outline-none"
                                aria-placeholder="Insira aqui os detalhes e objetivos principais desta tarefa..."
                            />
                        }
                        placeholder={
                            <div className="pointer-events-none absolute left-4 top-4 text-zinc-400">
                                Insira aqui os detalhes e objetivos principais
                                desta tarefa...
                            </div>
                        }
                        ErrorBoundary={LexicalErrorBoundary}
                    />

                    <HistoryPlugin />
                    <ListPlugin />
                    <CheckListPlugin />
                    <TabIndentationPlugin />

                    <OnChangePlugin
                        ignoreSelectionChange
                        onChange={(editorState) => {
                            editorState.read(() => {
                                const jsonString = JSON.stringify(
                                    editorState.toJSON(),
                                );

                                onChange?.(jsonString);
                            });
                        }}
                    />
                </div>
            </div>
        </LexicalComposer>
    );
}
