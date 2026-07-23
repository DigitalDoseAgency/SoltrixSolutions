"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BlogForm from "@/components/admin/blog/BlogForm";
import Toast from "@/components/ui/toast";
import {
  getAllBlogsAction,
  deleteBlogAction,
  updateBlogAction,
} from "@/actions/blog";
import { Loader2 } from "lucide-react";

export default function BlogCMSPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const headers = ["Title", "Author", "Tags", "Date", "Status", "Actions"];

  // Fetch blogs directly from MongoDB database
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await getAllBlogsAction();
      if (res?.success) {
        setBlogs(res.blogs || []);
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to load blogs from database.",
        });
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setToast({
        show: true,
        type: "error",
        message: "An error occurred while fetching blogs from database.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleOpenNew = () => {
    setEditingBlog(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setIsFormOpen(true);
  };

  const handleSaveBlog = async () => {
    setIsFormOpen(false);
    setEditingBlog(null);
    await fetchBlogs();
  };

  const toggleStatus = async (blog) => {
    const targetId = blog._id || blog.id;
    const currentStatus = (blog.status || "").toLowerCase();
    const nextStatus = currentStatus === "published" ? "draft" : "published";

    try {
      const res = await updateBlogAction(targetId, { status: nextStatus });
      if (res?.success) {
        setBlogs((prev) =>
          prev.map((b) =>
            (b._id || b.id) === targetId ? { ...b, status: nextStatus } : b
          )
        );
        setToast({
          show: true,
          type: "success",
          message: `Article status updated to ${nextStatus}!`,
        });
      } else {
        setToast({
          show: true,
          type: "error",
          message: res?.error || "Failed to update article status.",
        });
      }
    } catch (err) {
      console.error("Status update error:", err);
      setToast({
        show: true,
        type: "error",
        message: "Failed to update status in database.",
      });
    }
  };

  const deleteBlog = async (blog) => {
    const targetId = blog._id || blog.id;
    if (confirm("Are you sure you want to delete this blog post?")) {
      try {
        const res = await deleteBlogAction(targetId);
        if (res?.success) {
          setBlogs((prev) =>
            prev.filter((b) => (b._id || b.id) !== targetId)
          );
          setToast({
            show: true,
            type: "success",
            message: "Blog post deleted successfully from database.",
          });
        } else {
          setToast({
            show: true,
            type: "error",
            message: res?.error || "Failed to delete blog post.",
          });
        }
      } catch (err) {
        console.error("Delete error:", err);
        setToast({
          show: true,
          type: "error",
          message: "Failed to delete blog post from database.",
        });
      }
    }
  };

  const getStatusColor = (status) => {
    const s = (status || "").toLowerCase();
    switch (s) {
      case "published":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800";
      case "draft":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800";
      case "archived":
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700";
      default:
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  if (isFormOpen) {
    return (
      <BlogForm
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveBlog}
        initialData={editingBlog}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Articles & Publications
          </h1>
          <p className="text-zinc-550 dark:text-zinc-400 mt-1">
            Create, edit, draft, or delete publications distributed to the
            client portal.
          </p>
        </div>
        <Button
          onClick={handleOpenNew}
          className="bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-sm"
        >
          <svg
            className="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          New Article
        </Button>
      </div>

      <Card className="overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-900/50">
              <TableRow>
                {headers.map((header, idx) => (
                  <TableHead
                    key={idx}
                    className="font-semibold text-zinc-900 dark:text-white px-6 py-4 h-auto"
                  >
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={headers.length}
                    className="px-6 py-12 text-center text-zinc-500"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                      <span>Loading blogs from database...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : blogs.length > 0 ? (
                blogs.map((blog) => {
                  const keyId = blog._id || blog.id;
                  return (
                    <TableRow
                      key={keyId}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 text-zinc-650 dark:text-zinc-350"
                    >
                      <TableCell className="px-6 py-4 font-semibold text-zinc-900 dark:text-white max-w-xs truncate">
                        {blog.title}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        {blog.author || "—"}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {Array.isArray(blog.tags) && blog.tags.length > 0 ? (
                            blog.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 text-xs rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))
                          ) : (
                            <span className="text-zinc-400 dark:text-zinc-600">
                              —
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        {formatDate(blog.publishedAt || blog.createdAt)}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(blog.status)}`}
                        >
                          {blog.status}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 cursor-pointer"
                          onClick={() => handleOpenEdit(blog)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 cursor-pointer"
                          onClick={() => toggleStatus(blog)}
                        >
                          {blog.status === "published" ? "Unpublish" : "Publish"}
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="h-8 cursor-pointer"
                          onClick={() => deleteBlog(blog)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={headers.length}
                    className="px-6 py-10 text-center text-zinc-400 dark:text-zinc-500"
                  >
                    No articles found in database. Click "New Article" to create one.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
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
