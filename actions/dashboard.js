"use server";

import dbConnect from "@/db/mongodb";
import Admin from "@/models/admin";
import Blog from "@/models/blog";
import Contact from "@/models/contact";
import Job from "@/models/Job";
import JobApplication from "@/models/JobApplication";

/**
 * GET DASHBOARD STATS & RECENT ACTIVITY
 */
export async function getDashboardStatsAction() {
  try {
    await dbConnect();

    const [
      totalAdmins,
      totalQueries,
      unreadQueries,
      resolvedQueries,
      totalApplications,
      pendingApplications,
      totalBlogs,
      publishedBlogs,
      draftBlogs,
      totalJobs,
      activeJobs,
      recentContacts,
      recentApplications,
      recentBlogs,
    ] = await Promise.all([
      Admin.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: "unread" }),
      Contact.countDocuments({ status: "resolved" }),
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ status: "Pending" }),
      Blog.countDocuments(),
      Blog.countDocuments({ status: "published" }),
      Blog.countDocuments({ status: "draft" }),
      Job.countDocuments(),
      Job.countDocuments({ status: "active" }),
      Contact.find().sort({ createdAt: -1 }).limit(5).lean(),
      JobApplication.find().populate("job", "title").sort({ createdAt: -1 }).limit(5).lean(),
      Blog.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    // Format combined recent activity feed
    const activities = [];

    (recentContacts || []).forEach((item) => {
      activities.push({
        id: `contact-${item._id}`,
        user: item.name || "Client Visitor",
        email: item.email || "",
        action: `Submitted inquiry (${item.tag || "Contact Form"}): "${item.subject || (item.message ? item.message.slice(0, 40) + '...' : 'New message')}"`,
        rawDate: item.createdAt || new Date(),
        link: "/admin/queries",
        badge: item.status || "unread",
        category: "Contact Query",
      });
    });

    (recentApplications || []).forEach((item) => {
      const jobTitle = item.job?.title || "Career Opening";
      activities.push({
        id: `app-${item._id}`,
        user: item.fullName || "Applicant",
        email: item.email || "",
        action: `Applied for position: ${jobTitle}`,
        rawDate: item.createdAt || new Date(),
        link: "/admin/career/applications",
        badge: item.status || "Pending",
        category: "Job Application",
      });
    });

    (recentBlogs || []).forEach((item) => {
      activities.push({
        id: `blog-${item._id}`,
        user: item.author || "Admin Author",
        email: "",
        action: `Created/updated blog: "${item.title}"`,
        rawDate: item.updatedAt || item.createdAt || new Date(),
        link: "/admin/blog",
        badge: item.status || "draft",
        category: "Blog CMS",
      });
    });

    // Sort combined activity descending by timestamp
    activities.sort((a, b) => new Date(b.rawDate) - new Date(a.rawDate));
    const sortedActivities = activities.slice(0, 8);

    const totalDbRecords = totalAdmins + totalQueries + totalApplications + totalBlogs + totalJobs;

    return {
      success: true,
      stats: {
        totalAdmins,
        totalQueries,
        unreadQueries,
        resolvedQueries,
        totalApplications,
        pendingApplications,
        totalBlogs,
        publishedBlogs,
        draftBlogs,
        totalJobs,
        activeJobs,
        totalDbRecords,
      },
      recentActivity: JSON.parse(JSON.stringify(sortedActivities)),
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      success: false,
      error: error?.message || "Failed to fetch dashboard metrics.",
    };
  }
}
