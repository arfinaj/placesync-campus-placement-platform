import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import Interview from "../models/Interview.js";

export const getTPODashboard = async (req, res) => {
  try {
    const now = new Date();

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const [
      totalStudents,
      totalRecruiters,
      totalJobs,
      openJobs,
      totalApplications,
      applied,
      shortlisted,
      rejected,
      interviewApplications,
      selected,
      totalInterviews,
      scheduledInterviews,
      completedInterviews,
      upcomingInterviews,
      recentJobs,
      recentApplications,
      upcomingInterviewList,
      monthlyApplications,
    ] = await Promise.all([
      User.countDocuments({ role: "Student" }),
      User.countDocuments({ role: "Recruiter" }),

      Job.countDocuments(),
      Job.countDocuments({ status: "Open" }),

      Application.countDocuments(),
      Application.countDocuments({ status: "Applied" }),
      Application.countDocuments({ status: "Shortlisted" }),
      Application.countDocuments({ status: "Rejected" }),
      Application.countDocuments({ status: "Interview" }),
      Application.countDocuments({ status: "Selected" }),

      Interview.countDocuments(),
      Interview.countDocuments({ status: "Scheduled" }),
      Interview.countDocuments({ status: "Completed" }),
      Interview.countDocuments({
        status: "Scheduled",
        date: { $gte: now },
      }),

      Job.find()
        .populate("recruiter", "name email")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      Application.find()
        .populate("student", "name email")
        .populate("job", "title company")
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),

      Interview.find({
        status: "Scheduled",
        date: { $gte: now },
      })
        .populate("student", "name email")
        .populate("job", "title company")
        .populate("recruiter", "name email")
        .sort({ date: 1 })
        .limit(5)
        .lean(),

      Application.aggregate([
        {
          $match: {
            createdAt: { $gte: sixMonthsAgo },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
      ]),
    ]);

    return res.status(200).json({
      success: true,

      stats: {
        totalStudents,
        totalRecruiters,
        totalJobs,
        openJobs,
        totalApplications,
        selected,
        totalInterviews,
        scheduledInterviews,
        upcomingInterviews,
        completedInterviews,
      },

      applicationPipeline: {
        applied,
        shortlisted,
        rejected,
        interview: interviewApplications,
        selected,
      },

      interviewStats: {
        total: totalInterviews,
        scheduled: scheduledInterviews,
        completed: completedInterviews,
      },

      monthlyApplications,

      recentJobs,
      recentApplications,
      upcomingInterviewList,
    });

  } catch (error) {
    console.error("TPO Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load coordinator dashboard",
    });
  }
};


export const getRecruiters = async (req, res) => {
  try {
    // Get all jobs and their recruiter details
    const jobs = await Job.find()
      .populate("recruiter", "name email college createdAt")
      .sort({ createdAt: -1 })
      .lean();

    // Group jobs by recruiter
    const recruiterMap = new Map();

    jobs.forEach((job) => {
      if (!job.recruiter) return;

      const recruiterId = job.recruiter._id.toString();

      if (!recruiterMap.has(recruiterId)) {
        recruiterMap.set(recruiterId, {
          _id: recruiterId,
          name: job.recruiter.name,
          email: job.recruiter.email,
          college: job.recruiter.college || "Not provided",
          jobsPosted: 0,
          companies: new Set(),
          latestJob: null,
          joinedAt: job.recruiter.createdAt
        });
      }

      const recruiter = recruiterMap.get(recruiterId);

      recruiter.jobsPosted += 1;
      recruiter.companies.add(job.company);

      if (!recruiter.latestJob) {
        recruiter.latestJob = job.title;
      }
    });

    const recruiters = Array.from(recruiterMap.values()).map(
      (recruiter) => ({
        ...recruiter,
        companies: Array.from(recruiter.companies),
        company: Array.from(recruiter.companies).join(", ")
      })
    );

    return res.status(200).json({
      success: true,
      totalRecruiters: recruiters.length,
      recruiters
    });

  } catch (error) {
    console.error("Get recruiters error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load recruiters",
      error: error.message
    });
  }
};

