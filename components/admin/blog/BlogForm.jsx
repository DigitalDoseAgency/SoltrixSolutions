"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Toast from "@/components/ui/toast";
import { parseMarkdown } from "@/lib/markdown";
import { createBlogAction, updateBlogAction } from "@/actions/blog";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image as ImageIcon,
  Code,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  Eye,
  Edit3,
  HelpCircle,
  Sparkles,
} from "lucide-react";

export default function BlogForm({ onClose, onSave, initialData = null }) {
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    author: "",
    content: "",
    tag: "blog",
    tags: "",
    image: "",
    status: "draft",
    publishedAt: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });
  const [editorTab, setEditorTab] = useState("write"); // 'write' | 'preview' | 'guide'
  const fileInputRef = useRef(null);
  const formRef = useRef(null);
  const contentRef = useRef(null);

  const insertMarkdown = (prefix, suffix = "", defaultText = "") => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const selectedText = formData.content.substring(start, end) || defaultText;
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newContent =
      formData.content.substring(0, start) +
      replacement +
      formData.content.substring(end);

    setFormData((prev) => ({ ...prev, content: newContent }));

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selectedText.length,
      );
    }, 0);
  };

  useEffect(() => {
    if (initialData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        title: initialData.title || "",
        excerpt: initialData.excerpt || "",
        author: initialData.author || "",
        content: initialData.content || "",
        tag: initialData.tag || "blog",
        tags: Array.isArray(initialData.tags)
          ? initialData.tags.join(", ")
          : initialData.tags || "",
        image: initialData.image || "",
        status: initialData.status || "draft",
        publishedAt: initialData.publishedAt
          ? new Date(initialData.publishedAt).toISOString().slice(0, 16)
          : new Date().toISOString().slice(0, 16),
      });
    } else {
      setFormData({
        title: "",
        excerpt: "",
        author: "",
        content: "",
        tag: "blog",
        tags: "",
        image: "",
        status: "draft",
        publishedAt: new Date().toISOString().slice(0, 16),
      });
    }
    setErrors({});
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData((prev) => ({ ...prev, image: e.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = (data) => {
    const newErrors = {};
    if (!data.title?.trim()) newErrors.title = "Title is required";
    if (!data.content?.trim()) newErrors.content = "Content is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormAction = async (formDataPayload) => {
    setIsSubmitting(true);
    try {
      let titleVal = formData.title;
      let excerptVal = formData.excerpt;
      let authorVal = formData.author;
      let contentVal = formData.content;
      let statusVal = formData.status;
      let publishedAtVal = formData.publishedAt;
      let tagVal = formData.tag;
      let tagsVal = formData.tags;
      let imageVal = formData.image;

      if (formDataPayload && typeof formDataPayload.get === "function") {
        titleVal = formDataPayload.get("title") ?? titleVal;
        excerptVal = formDataPayload.get("excerpt") ?? excerptVal;
        authorVal = formDataPayload.get("author") ?? authorVal;
        contentVal = formDataPayload.get("content") ?? contentVal;
        statusVal = formDataPayload.get("status") ?? statusVal;
        publishedAtVal = formDataPayload.get("publishedAt") ?? publishedAtVal;
        tagVal = formDataPayload.get("tag") ?? tagVal;
        tagsVal = formDataPayload.get("tags") ?? tagsVal;
        imageVal = formDataPayload.get("image") ?? imageVal;
      }

      const currentData = {
        title: titleVal,
        excerpt: excerptVal,
        author: authorVal,
        content: contentVal,
        status: statusVal,
        publishedAt: publishedAtVal,
        tag: tagVal,
        tags: tagsVal,
        image: imageVal,
      };

      if (!validate(currentData)) {
        setIsSubmitting(false);
        setToast({
          show: true,
          type: "error",
          message: "Please fill in all required fields (Title and Content).",
        });
        return;
      }

      let res;
      const isUpdate = Boolean(
        initialData && (initialData._id || initialData.id),
      );
      if (isUpdate) {
        res = await updateBlogAction(
          initialData._id || initialData.id,
          currentData,
        );
      } else {
        res = await createBlogAction(
          formDataPayload instanceof FormData ? formDataPayload : currentData,
        );
      }

      if (res?.success) {
        const savedBlog = res.blog || currentData;
        setToast({
          show: true,
          type: "success",
          message: isUpdate
            ? "Blog article updated successfully!"
            : "Blog article & cover image uploaded successfully!",
        });
        setTimeout(() => {
          onSave(savedBlog);
        }, 1200);
      } else if (res?.error) {
        setToast({
          show: true,
          type: "error",
          message: res.error || "Failed to save blog post.",
        });
      } else {
        // Fallback save if offline
        setToast({
          show: true,
          type: "success",
          message: "Blog article saved successfully!",
        });
        setTimeout(() => {
          onSave(currentData);
        }, 1200);
      }
    } catch (err) {
      console.error("Form action submission error:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while saving the blog post.",
      });
      setTimeout(() => {
        onSave(formData);
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 mx-auto">
      {/* Top Navigation & Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            type="button"
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
            title="Back to Articles"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {initialData ? "Edit Article" : "Create New Article"}
            </h1>
            <p className=" text-zinc-500 dark:text-zinc-400 mt-0.5">
              Fill in the article details below to publish or update content.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            formAction={handleFormAction}
            disabled={isSubmitting}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 cursor-pointer shadow-sm"
          >
            {isSubmitting
              ? "Saving..."
              : initialData
                ? "Update Article"
                : "Publish / Save"}
          </Button>
        </div>
      </div>

      {/* Main Form Page Container */}
      <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 backdrop-blur-sm shadow-sm">
        <CardContent className="p-6 sm:p-8">
          <form ref={formRef} action={handleFormAction} className="space-y-8">
            {/* Hidden field for image data */}
            <input type="hidden" name="image" value={formData.image} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content Area (Title, Excerpt, Content) */}
              <div className="lg:col-span-2 space-y-6">
                {/* Title */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Article Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter a captivating article title..."
                    className={`w-full bg-zinc-50 dark:bg-zinc-800/40 border ${
                      errors.title
                        ? "border-red-500"
                        : "border-zinc-300 dark:border-zinc-700"
                    } focus:ring-2 focus:ring-indigo-500 text-zinc-900 dark:text-white h-11 px-4 text-base`}
                  />
                  {errors.title && (
                    <p className=" text-red-500 mt-1.5">{errors.title}</p>
                  )}
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Excerpt / Summary
                  </label>
                  <textarea
                    name="excerpt"
                    rows="3"
                    value={formData.excerpt}
                    onChange={handleChange}
                    placeholder="Provide a brief summary of the article for blog feeds, search engines, and previews..."
                    className="w-full rounded-lg bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-300 dark:border-zinc-700 p-3  text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-y"
                  />
                </div>

                {/* Content with Markdown Editor & Live Preview */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <div>
                      <label className="block  font-bold text-zinc-800 dark:text-zinc-200">
                        Main Content <span className="text-red-500">*</span>
                      </label>
                      <p className=" text-zinc-500 dark:text-zinc-400 mt-0.5">
                        Supports standard Markdown formatting (`# Heading`,
                        `**bold**`, `*italic*`, `[Link](url)`, `![Image](url)`,
                        `- list`, `&gt; quote`)
                      </p>
                    </div>

                    {/* Mode Selector Tabs */}
                    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-xl border border-zinc-200/80 dark:border-zinc-700/60 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setEditorTab("write")}
                        className={`flex items-center gap-1.5 px-3 py-1.5  font-semibold rounded-lg transition-all cursor-pointer ${
                          editorTab === "write"
                            ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Write</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditorTab("preview")}
                        className={`flex items-center gap-1.5 px-3 py-1.5  font-semibold rounded-lg transition-all cursor-pointer ${
                          editorTab === "preview"
                            ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditorTab("guide")}
                        className={`flex items-center gap-1.5 px-3 py-1.5  font-semibold rounded-lg transition-all cursor-pointer ${
                          editorTab === "guide"
                            ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Guide</span>
                      </button>
                    </div>
                  </div>

                  {/* WRITE TAB */}
                  {editorTab === "write" && (
                    <div className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/40 overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all">
                      {/* Formatting Quick Toolbar */}
                      <div className="flex flex-wrap items-center gap-1 p-2 bg-zinc-100/90 dark:bg-zinc-800/90 border-b border-zinc-200 dark:border-zinc-700/80">
                        <button
                          type="button"
                          title="Heading 1"
                          onClick={() => insertMarkdown("# ", "", "Heading 1")}
                          className="p-1.5 rounded  font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Heading1 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Heading 2"
                          onClick={() => insertMarkdown("## ", "", "Heading 2")}
                          className="p-1.5 rounded  font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Heading2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Heading 3"
                          onClick={() =>
                            insertMarkdown("### ", "", "Heading 3")
                          }
                          className="p-1.5 rounded  font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Heading3 className="w-4 h-4" />
                        </button>

                        <div className="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />

                        <button
                          type="button"
                          title="Bold (**text**)"
                          onClick={() =>
                            insertMarkdown("**", "**", "bold text")
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Bold className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Italic (*text*)"
                          onClick={() =>
                            insertMarkdown("*", "*", "italic text")
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Italic className="w-4 h-4" />
                        </button>

                        <div className="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />

                        <button
                          type="button"
                          title="Bullet List (- item)"
                          onClick={() => insertMarkdown("- ", "", "List item")}
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <List className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Numbered List (1. item)"
                          onClick={() =>
                            insertMarkdown("1. ", "", "Numbered item")
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <ListOrdered className="w-4 h-4" />
                        </button>

                        <div className="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />

                        <button
                          type="button"
                          title="Link ([Text](url))"
                          onClick={() =>
                            insertMarkdown(
                              "[",
                              "](https://example.com)",
                              "Link text",
                            )
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <LinkIcon className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Image (![Alt](url))"
                          onClick={() =>
                            insertMarkdown(
                              "![",
                              "](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)",
                              "Image description",
                            )
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <ImageIcon className="w-4 h-4" />
                        </button>

                        <div className="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />

                        <button
                          type="button"
                          title="Inline Code (`code`)"
                          onClick={() => insertMarkdown("`", "`", "code")}
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Code className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          title="Fenced Code Block (```)"
                          onClick={() =>
                            insertMarkdown(
                              "```js\n",
                              "\n```",
                              "console.log('Hello World');",
                            )
                          }
                          className="p-1.5 rounded  font-mono font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          ```
                        </button>
                        <button
                          type="button"
                          title="Blockquote (> quote)"
                          onClick={() =>
                            insertMarkdown("> ", "", "Blockquote text")
                          }
                          className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                        >
                          <Quote className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Textarea Raw Markdown Input */}
                      <textarea
                        ref={contentRef}
                        name="content"
                        rows="15"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder={`# Article Main Heading\n\nWrite your article here using **Markdown** formatting.\n\n## Section 1\nUse **bold** for key phrases, *italics* for secondary points, or \`inline code\`.\n\n- Bullet point feature 1\n- Bullet point feature 2\n\n1. First step\n2. Second step\n\n> "This is a highlighted blockquote statement."\n\nLink to [Our Website](https://example.com) or add images using ![Image Alt](image-url.jpg)\n\n\`\`\`javascript\n// Code blocks\nconsole.log('Markdown ready!');\n\`\`\``}
                        className={`w-full bg-transparent p-4  font-mono text-zinc-900 dark:text-white focus:outline-none transition-colors resize-y leading-relaxed`}
                      />
                    </div>
                  )}

                  {/* PREVIEW TAB */}
                  {editorTab === "preview" && (
                    <div className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 min-h-[380px] max-h-[550px] overflow-y-auto shadow-inner">
                      {formData.content?.trim() ? (
                        <div
                          className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-black prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:pl-4 prose-blockquote:italic"
                          dangerouslySetInnerHTML={{
                            __html: parseMarkdown(formData.content),
                          }}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-zinc-400 dark:text-zinc-500">
                          <Eye className="w-10 h-10 mb-2 opacity-50" />
                          <p className=" font-medium">
                            No Markdown content written yet.
                          </p>
                          <p className=" text-zinc-400 mt-1">
                            Switch to the &quot;Write&quot; tab to start
                            authoring.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* GUIDE TAB */}
                  {editorTab === "guide" && (
                    <div className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-850 p-5 space-y-4">
                      <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold ">
                        <Sparkles className="w-4 h-4" />
                        <span>Supported Markdown Syntax Reference</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            # Headings
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            # Heading 1<br />
                            ## Heading 2<br />
                            ### Heading 3
                          </code>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            Text Formatting
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            **bold text**
                            <br />
                            *italic text*
                          </code>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            Lists
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            - Bullet item
                            <br />
                            1. Numbered item
                          </code>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            Links & Images
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            [Link Text](url)
                            <br />
                            ![Alt Text](image-url)
                          </code>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            Code & Blockquotes
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            `inline code`
                            <br />
                            ```js\ncode block\n```
                            <br />
                            &gt; Blockquote
                          </code>
                        </div>
                        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-700">
                          <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-1">
                            Horizontal Rule
                          </span>
                          <code className="text-indigo-600 dark:text-indigo-400 font-mono">
                            ---
                          </code>
                        </div>
                      </div>
                    </div>
                  )}

                  {errors.content && (
                    <p className=" text-red-500 mt-1.5 font-medium">
                      {errors.content}
                    </p>
                  )}
                </div>
              </div>

              {/* Sidebar Meta Settings */}
              <div className="space-y-6 bg-zinc-50/70 dark:bg-zinc-850 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 h-fit">
                <h3 className=" font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-700 pb-2">
                  Article Settings
                </h3>

                {/* Cover Image Upload Area */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Cover Image
                  </label>

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="image-upload-input"
                  />

                  {formData.image ? (
                    <div className="relative rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 group shadow-sm h-44 w-full">
                      <Image
                        src={formData.image}
                        alt="Cover Image Preview"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white/90 text-zinc-900 hover:bg-white  cursor-pointer shadow"
                        >
                          Change
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={removeImage}
                          className=" cursor-pointer shadow"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                        isDragging
                          ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20"
                          : "border-zinc-300 dark:border-zinc-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-white dark:bg-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                      }`}
                    >
                      <div className="p-3 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 mb-2">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <p className=" font-semibold text-zinc-800 dark:text-zinc-200 text-center">
                        Click to upload image file
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center mt-0.5">
                        or drag & drop PNG, JPG, WEBP
                      </p>
                    </div>
                  )}

                  <div className="mt-2">
                    <Input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="Or paste image URL (https://... or /industries_3d_city.png)"
                      className="w-full bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white h-8 "
                    />
                  </div>
                </div>

                {/* Author */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Author
                  </label>
                  <Input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="e.g. Marcus Vance"
                    className="w-full bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white h-9"
                  />
                </div>

                {/* Category Tag */}
                <div>
                  <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Category Tag
                  </label>
                  <select
                    name="tag"
                    value={formData.tag}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer capitalize"
                  >
                    <option value="blog">Blog</option>
                    <option value="casestudies">Case Studies</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 px-3 py-2  text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                {/* Published At */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Publish Date & Time
                  </label>
                  <Input
                    type="datetime-local"
                    name="publishedAt"
                    value={formData.publishedAt}
                    onChange={handleChange}
                    className="w-full bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white h-9"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block  font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Tags{" "}
                    <span className=" text-zinc-400 font-normal">
                      (comma separated)
                    </span>
                  </label>
                  <Input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="Infrastructure, AWS, Node.js"
                    className="w-full bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white h-9"
                  />
                  {formData.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {formData.tags
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5  rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                          >
                            #{tag}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                className="cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                formAction={handleFormAction}
                disabled={isSubmitting}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 cursor-pointer shadow-sm"
              >
                {isSubmitting
                  ? "Saving..."
                  : initialData
                    ? "Update Article"
                    : "Publish / Save"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
