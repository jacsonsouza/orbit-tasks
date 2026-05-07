import { Icon } from "@iconify/react";
import {
    INSERT_CHECK_LIST_COMMAND,
    INSERT_ORDERED_LIST_COMMAND,
    INSERT_UNORDERED_LIST_COMMAND,
    ListNode,
    REMOVE_LIST_COMMAND,
} from "@lexical/list";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
    $createHeadingNode,
    $createQuoteNode,
    $isHeadingNode,
} from "@lexical/rich-text";
import { $setBlocksType } from "@lexical/selection";
import {
    $findMatchingParent,
    $getNearestNodeOfType,
    mergeRegister,
} from "@lexical/utils";
import {
    $createParagraphNode,
    $getSelection,
    $isRangeSelection,
    $isRootOrShadowRoot,
    CAN_REDO_COMMAND,
    CAN_UNDO_COMMAND,
    COMMAND_PRIORITY_LOW,
    FORMAT_ELEMENT_COMMAND,
    FORMAT_TEXT_COMMAND,
    REDO_COMMAND,
    UNDO_COMMAND,
} from "lexical";
import React, { useCallback, useEffect, useRef, useState } from "react";

const BLOCK_TYPES = [
    { label: "Normal", value: "paragraph" },
    { label: "Heading 1", value: "h1" },
    { label: "Heading 2", value: "h2" },
    { label: "Heading 3", value: "h3" },
    { label: "Quote", value: "quote" },
    { label: "Bullet list", value: "bullet" },
    { label: "Numbered list", value: "number" },
    { label: "Task list", value: "check" },
];

function updateBlockType(editor, createNode) {
    editor.update(() => {
        const selection = $getSelection();

        if (!$isRangeSelection(selection)) {
            return;
        }

        $setBlocksType(selection, createNode);
    });

    editor.focus();
}

function applyBlockType(editor, type, currentListType) {
    if (type === "bullet") {
        if (currentListType === "bullet") {
            editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
        } else {
            editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
        }

        editor.focus();
        return;
    }

    if (type === "number") {
        if (currentListType === "number") {
            editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
        } else {
            editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
        }

        editor.focus();
        return;
    }

    if (type === "check") {
        if (currentListType === "check") {
            editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
        } else {
            editor.dispatchCommand(INSERT_CHECK_LIST_COMMAND, undefined);
        }

        editor.focus();
        return;
    }

    if (type === "paragraph") {
        updateBlockType(editor, () => $createParagraphNode());
        return;
    }

    if (type === "quote") {
        updateBlockType(editor, () => $createQuoteNode());
        return;
    }

    updateBlockType(editor, () => $createHeadingNode(type));
}

function clearFormatting(editor) {
    editor.update(() => {
        const selection = $getSelection();

        if (!$isRangeSelection(selection)) {
            return;
        }

        if (selection.hasFormat("bold")) {
            selection.formatText("bold");
        }

        if (selection.hasFormat("italic")) {
            selection.formatText("italic");
        }

        if (selection.hasFormat("underline")) {
            selection.formatText("underline");
        }

        if (selection.hasFormat("strikethrough")) {
            selection.formatText("strikethrough");
        }

        if (selection.hasFormat("code")) {
            selection.formatText("code");
        }

        $setBlocksType(selection, () => $createParagraphNode());
    });

    editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
    editor.focus();
}

function Divider() {
    return <div className="mx-1 w-px self-stretch bg-orbit-border" />;
}

function ToolbarButton({
    icon,
    label,
    active = false,
    disabled = false,
    onClick,
}) {
    const btnBase =
        "group flex cursor-pointer items-center justify-center rounded-md border-0 p-1.5 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orbit-accent";

    const btnInactive =
        "bg-transparent text-orbit-light enabled:hover:bg-white/10";

    const btnActive =
        "bg-orbit-accent text-white enabled:hover:bg-orbit-accent/80";

    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`${btnBase} ${active ? btnActive : btnInactive}`}
            aria-label={label}
            aria-pressed={active}
            title={label}
        >
            <Icon icon={icon} className="text-lg" />
        </button>
    );
}

export function ToolbarPlugin() {
    const [editor] = useLexicalComposerContext();

    const toolbarRef = useRef(null);

    const [canUndo, setCanUndo] = useState(false);
    const [canRedo, setCanRedo] = useState(false);

    const [blockType, setBlockType] = useState("paragraph");
    const [listType, setListType] = useState(null);

    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderline, setIsUnderline] = useState(false);
    const [isStrikethrough, setIsStrikethrough] = useState(false);
    const [isCode, setIsCode] = useState(false);

    const [elementFormat, setElementFormat] = useState("left");

    const $updateToolbar = useCallback(() => {
        const selection = $getSelection();

        if (!$isRangeSelection(selection)) {
            return;
        }

        const anchorNode = selection.anchor.getNode();

        let topLevelElement = $findMatchingParent(anchorNode, (element) => {
            const parent = element.getParent();
            return parent !== null && $isRootOrShadowRoot(parent);
        });

        if (topLevelElement === null) {
            topLevelElement = anchorNode.getTopLevelElementOrThrow();
        }

        const listNode = $getNearestNodeOfType(anchorNode, ListNode);

        if (listNode !== null) {
            const currentListType = listNode.getListType();

            setBlockType(currentListType);
            setListType(currentListType);
        } else if ($isHeadingNode(topLevelElement)) {
            setBlockType(topLevelElement.getTag());
            setListType(null);
        } else {
            setBlockType(topLevelElement.getType());
            setListType(null);
        }

        setElementFormat(topLevelElement.getFormatType() || "left");

        setIsBold(selection.hasFormat("bold"));
        setIsItalic(selection.hasFormat("italic"));
        setIsUnderline(selection.hasFormat("underline"));
        setIsStrikethrough(selection.hasFormat("strikethrough"));
        setIsCode(selection.hasFormat("code"));
    }, []);

    useEffect(() => {
        return mergeRegister(
            editor.registerUpdateListener(({ editorState }) => {
                editorState.read(() => {
                    $updateToolbar();
                });
            }),

            editor.registerCommand(
                CAN_UNDO_COMMAND,
                (payload) => {
                    setCanUndo(payload);
                    return false;
                },
                COMMAND_PRIORITY_LOW,
            ),

            editor.registerCommand(
                CAN_REDO_COMMAND,
                (payload) => {
                    setCanRedo(payload);
                    return false;
                },
                COMMAND_PRIORITY_LOW,
            ),
        );
    }, [editor, $updateToolbar]);

    const formatText = (format) => {
        editor.dispatchCommand(FORMAT_TEXT_COMMAND, format);
        editor.focus();
    };

    const formatElement = (format) => {
        editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, format);
        editor.focus();
    };

    const formatList = (type) => {
        if (listType === type) {
            editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
            editor.focus();
            return;
        }

        if (type === "bullet") {
            editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
        }

        if (type === "number") {
            editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
        }

        if (type === "check") {
            editor.dispatchCommand(INSERT_CHECK_LIST_COMMAND, undefined);
        }

        editor.focus();
    };

    return (
        <div
            ref={toolbarRef}
            className="sticky top-0 z-10 flex flex-wrap items-center gap-1 overflow-x-auto border-b border-b-orbit-border bg-orbit-input px-2 py-1.5"
        >
            <select
                className="cursor-pointer appearance-none rounded-md border border-transparent bg-transparent px-2 py-1 text-sm font-medium text-orbit-light outline-none ring-orbit-accent hover:bg-white/10 focus:ring-2"
                value={blockType}
                onChange={(event) =>
                    applyBlockType(editor, event.target.value, listType)
                }
                aria-label="Block type"
                title="Block type"
            >
                {BLOCK_TYPES.map(({ label, value }) => (
                    <option
                        className="bg-orbit-input"
                        key={value}
                        value={value}
                    >
                        {label}
                    </option>
                ))}
            </select>

            <Divider />

            <ToolbarButton
                icon="lucide:undo"
                label="Undo"
                disabled={!canUndo}
                onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
            />

            <ToolbarButton
                icon="lucide:redo"
                label="Redo"
                disabled={!canRedo}
                onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
            />

            <Divider />

            <ToolbarButton
                icon="lucide:bold"
                label="Bold"
                active={isBold}
                onClick={() => formatText("bold")}
            />

            <ToolbarButton
                icon="lucide:italic"
                label="Italic"
                active={isItalic}
                onClick={() => formatText("italic")}
            />

            <ToolbarButton
                icon="lucide:underline"
                label="Underline"
                active={isUnderline}
                onClick={() => formatText("underline")}
            />

            <ToolbarButton
                icon="lucide:strikethrough"
                label="Strikethrough"
                active={isStrikethrough}
                onClick={() => formatText("strikethrough")}
            />

            <ToolbarButton
                icon="lucide:code"
                label="Inline code"
                active={isCode}
                onClick={() => formatText("code")}
            />

            <Divider />

            <ToolbarButton
                icon="lucide:list"
                label="Bullet list"
                active={listType === "bullet"}
                onClick={() => formatList("bullet")}
            />

            <ToolbarButton
                icon="lucide:list-ordered"
                label="Numbered list"
                active={listType === "number"}
                onClick={() => formatList("number")}
            />

            <ToolbarButton
                icon="lucide:list-checks"
                label="Task list"
                active={listType === "check"}
                onClick={() => formatList("check")}
            />

            <Divider />

            <ToolbarButton
                icon="lucide:align-left"
                label="Align left"
                active={elementFormat === "left" || elementFormat === ""}
                onClick={() => formatElement("left")}
            />

            <ToolbarButton
                icon="lucide:align-center"
                label="Align center"
                active={elementFormat === "center"}
                onClick={() => formatElement("center")}
            />

            <ToolbarButton
                icon="lucide:align-right"
                label="Align right"
                active={elementFormat === "right"}
                onClick={() => formatElement("right")}
            />

            <ToolbarButton
                icon="lucide:align-justify"
                label="Justify"
                active={elementFormat === "justify"}
                onClick={() => formatElement("justify")}
            />

            <Divider />

            <ToolbarButton
                icon="lucide:remove-formatting"
                label="Clear formatting"
                onClick={() => clearFormatting(editor)}
            />
        </div>
    );
}
