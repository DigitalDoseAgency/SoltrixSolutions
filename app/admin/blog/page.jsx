"use client";

import { useState } from "react";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BlogCMSPage() {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Scale AWS Node Server for Millions of Request sessions",
      author: "Marcus Vance",
      category: "Infrastructure",
      date: "Jul 08, 2026",
      status: "Published",
    },
    {
      id: 2,
      title: "Mastering Next.js Route Groups and Parallel Routes",
      author: "Marcus Vance",
      category: "Frontend",
      date: "Jun 30, 2026",
      status: "Published",
    },
    {
      id: 3,
      title: "Optimizing PostgreSQL Query Speeds natively",
      author: "Sarah Jenkins",
      category: "Database",
      date: "Jun 24, 2026",
      status: "Draft",
    },
    {
      id: 4,
      title: "Building Micro-Animations using Vanilla CSS Variables",
      author: "Sarah Jenkins",
      category: "Design System",
      date: "May 18, 2026",
      status: "Archived",
    },
  ]);

  const headers = ["Title", "Author", "Category", "Date", "Status", "Actions"];

  const toggleStatus = (id) => {
    setBlogs((prev) =>
      prev.map((blog) => {
        if (blog.id === id) {
          const nextStatus =
            blog.status === "Published"
              ? "Draft"
              : blog.status === "Draft"
              ? "Published"
              : "Draft";
          return { ...blog, status: nextStatus };
        }
        return blog;
      })
    );
  };

  const deleteBlog = (id) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      setBlogs((prev) => prev.filter((blog) => blog.id !== id));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Published":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-450";
      case "Draft":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-450";
      default:
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Articles & Publications
          </h1>
          <p className="text-zinc-550 dark:text-zinc-400 mt-1">
            Create, edit, draft, or delete publications distributed to the client portal.
          </p>
        </div>
        <Button className="cursor-pointer">
          <svg
            className="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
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
                  <TableHead key={idx} className="font-semibold text-zinc-900 dark:text-white px-6 py-4 h-auto">
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogs.length > 0 ? (
                blogs.map((blog) => (
                  <TableRow key={blog.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 text-zinc-650 dark:text-zinc-350">
                    <TableCell className="px-6 py-4 font-semibold text-zinc-900 dark:text-white max-w-xs truncate">
                      {blog.title}
                    </TableCell>
                    <TableCell className="px-6 py-4">{blog.author}</TableCell>
                    <TableCell className="px-6 py-4">{blog.category}</TableCell>
                    <TableCell className="px-6 py-4">{blog.date}</TableCell>
                    <TableCell className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold ${getStatusColor(blog.status)}`}>
                        {blog.status}
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-4 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 cursor-pointer"
                        onClick={() => toggleStatus(blog.id)}
                      >
                        {blog.status === "Published" ? "Unpublish" : "Publish"}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-8 cursor-pointer"
                        onClick={() => deleteBlog(blog.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={headers.length}
                    className="px-6 py-10 text-center text-zinc-400 dark:text-zinc-500"
                  >
                    No articles available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
