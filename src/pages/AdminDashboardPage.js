import React, { useCallback, useEffect, useRef } from 'react';
// Import icons 
import { FaUsers as Users, FaBookOpen as BookOpen, FaChartBar as BarChart, FaCalendar as Calendar } from 'react-icons/fa';
// Import components
import StatsCard from '../components/dashboard/StatsCard';
import UpcomingExams from '../components/dashboard/UpcomingExams';
import RecentActivity from '../components/dashboard/RecentActivity';
import DataTable from '../components/dashboard/DataTable';
import { useDispatch, useSelector } from 'react-redux';
import { getExams } from '../redux/actions/examActions';
import { getAllStudents, getStudentsActivity } from '../redux/actions/studentActions';
import QuickActions from '../components/dashboard/QuickActions';

const AdminDashboardPage = () => {
  const { exams } = useSelector(state => state.exams);
  const { students, activity } = useSelector(state => state.studentState);

  const dispatch = useDispatch();
  const hasFetchedExams = useRef(false);

  const fetchExams = useCallback(async () => {
    try {
      await dispatch(getExams());
      await dispatch(getAllStudents());
      await dispatch(getStudentsActivity());
    } catch (error) {
      console.error('Failed to fetch exams:', error);
    }
  }, [dispatch]);

  useEffect(() => {
    if (!hasFetchedExams.current) {
      fetchExams(); // Fetch exams only on initial mount
      hasFetchedExams.current = true; // Mark as fetched
    }
  }, [dispatch, fetchExams]); // Dependency array includes dispatch


  // Filter active exams (exams with a date today)
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Set time to midnight for accurate comparison

  // Filter upcoming exams (exams with a date in the future)
  const upcomingExams = exams ? exams.filter(exam => new Date(exam.date) >= today) : [];

  const activeExams = exams ? exams.filter(exam => {
    const examDate = new Date(exam.date);
    examDate.setHours(0, 0, 0, 0); // Set exam date to midnight
    return examDate.getTime() === today.getTime(); // Compare only date parts
  }) : [];

  // Calculate Completion Rate
  const completedExams = exams ? exams.filter(exam => new Date(exam.date) < new Date()).length : 0;
  const totalExams = exams ? exams.length : 0;
  const completionRate = totalExams > 0 ? ((completedExams / totalExams) * 100).toFixed(0) + '%' : '0%';

  // Prepare table data
  const tableData = exams ? exams.map(exam => {
    // Count students who took the exam
    const examResults = activity?.activities?.filter(act => act.examId === exam._id) || [];
    const totalStudents = examResults.length;
    const passedStudents = examResults.filter(act => act.score >= (exam.passingScore || 40)).length;
    const failedStudents = totalStudents - passedStudents;
    const pendingStudents = students ? students.length - totalStudents : 0;

    return {
      date: new Date(exam.date).toLocaleDateString(),
      examName: exam.name,
      students: totalStudents,
      passed: passedStudents,
      failed: failedStudents,
      pending: pendingStudents > 0 ? pendingStudents : 0
    };
  }) : [];

  const stats = [
    { title: 'Total Students', value: students ? students.length : 0, icon: Users, bgColor: "bg-blue-600" },
    { title: 'Active Exams', value: activeExams.length, icon: BookOpen, bgColor: "bg-red-600" },
    { title: 'Completion Rate', value: completionRate, icon: BarChart, bgColor: "bg-green-600" },
    { title: 'Upcoming Exams', value: upcomingExams.length, icon: Calendar, bgColor: "bg-cyan-600" }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <QuickActions />
      </div>

      {/* Two Column Layout - Upcoming Exams & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Exams */}
        <UpcomingExams exams={upcomingExams} />

        {/* Recent Activity */}
        <RecentActivity activities={activity?.activities} />
      </div>

      {/* Data Table Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Exam Analytics</h2>
        <DataTable data={tableData} />
      </div>
    </div>
  );
}

export default AdminDashboardPage;
