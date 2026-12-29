'use strict';
// A made-up Canvas site for looking at the themes: three courses, their work, and nothing real.
const http = require('node:http');
const DAY = 864e5;
const at = (days, h = 20) => { const d = new Date(Date.now() + days * DAY); d.setHours(h, 0, 0, 0); return d.toISOString(); };
const me = { id: 7, name: 'Sample Student', short_name: 'Sample', primary_email: 'student@example.edu', login_id: 'student', avatar_url: '' };
const course = (id, code, name, score) => ({ id, name, course_code: code, workflow_state: 'available', term: { id: 1, name: 'Semester 1' }, teachers: [{ id: 90 + id, display_name: 'Dr. Example' }], enrollments: [{ type: 'student', computed_current_score: score, computed_current_grade: 'B+' }] });
const courses = [course(1, 'IT 6024', 'Cloud Systems Architecture', 88.5), course(2, 'IT 6030', 'Applied Data Security', 91), course(3, 'IT 6011', 'Software Engineering Studio', 79.4)];
const work = (id, name, due, points, sub = {}) => ({ id, name, due_at: at(due), points_possible: points, submission_types: ['online_upload'], allowed_extensions: ['pdf'], published: true, html_url: 'https://canvas.example.edu/courses/1/assignments/' + id, description: '<p>Draw the diagram, then explain <strong>two trade-offs</strong> in your own words.</p><ul><li>One page</li><li>PDF only</li></ul>', submission: { workflow_state: 'unsubmitted', ...sub }, rubric: [{ id: 'r1', description: 'Diagram', points: points / 2 }, { id: 'r2', description: 'Explanation', points: points / 2 }] });
const assignments = [work(11, 'Migration diagram', 1, 20), work(12, 'Load balancer lab', 6, 30), work(13, 'Reading log', -3, 10, { workflow_state: 'graded', score: 9, grade: '9', submitted_at: at(-4) }), work(14, 'Cost report', -1, 25, { missing: true })];
const groups = [{ id: 1, name: 'Assignments', group_weight: 60, assignments: assignments.slice(0, 3) }, { id: 2, name: 'Labs', group_weight: 40, assignments: assignments.slice(3) }];
const topics = [{ id: 31, title: 'Which region would you pick?', message: '<p>Share your choice and one reason.</p>', posted_at: at(-2), author: { display_name: 'Dr. Example' }, discussion_subentry_count: 4, unread_count: 2, published: true }, { id: 32, title: 'Lab groups', message: '<p>Write your group here.</p>', posted_at: at(-6), author: { display_name: 'Dr. Example' }, discussion_subentry_count: 9, published: true }];
const item = (id, title, type, done) => ({ id, title, type, content_id: id, published: true, completion_requirement: { type: 'must_view', completed: done } });
const routes = [
  [/users\/self\/profile/, me],
  [/courses\/\d+\/tabs/, ['home', 'announcements', 'modules', 'assignments', 'quizzes', 'grades', 'discussions', 'files', 'pages', 'people'].map((id, i) => ({ id, label: id[0].toUpperCase() + id.slice(1), position: i + 1, visibility: 'public' }))],
  [/courses\/\d+\/modules/, [{ id: 21, name: 'Week 3: Scaling', state: 'started', items: [item(1, 'Lecture slides', 'File', true), item(2, 'Why scale out?', 'Page', true), item(11, 'Migration diagram', 'Assignment', false), item(4, 'Week 3 quiz', 'Quiz', false)] }, { id: 22, name: 'Week 4: Storage', state: 'unlocked', items: [item(5, 'Reading', 'Page', false), item(12, 'Load balancer lab', 'Assignment', false)] }]],
  [/assignment_groups/, groups],
  [/submissions\/self/, { workflow_state: 'unsubmitted', submission_comments: [{ author: { display_name: 'Dr. Example' }, created_at: at(-1), comment: 'Good start, label the arrows.' }] }],
  [/courses\/\d+\/assignments/, assignments],
  [/courses\/\d+\/quizzes/, [{ id: 41, title: 'Week 3 quiz', quiz_type: 'assignment', question_count: 10, points_possible: 10, due_at: at(3), time_limit: 20, allowed_attempts: 2, published: true }]],
  [/discussion_topics\/\d+\/view/, { participants: [{ id: 5, display_name: 'Another Student' }], view: [{ id: 1, user_id: 5, message: '<p>The closest one, for speed.</p>', created_at: at(-1) }] }],
  [/discussion_topics\?only_announcements/, [{ ...topics[1], title: 'No class on Thursday', message: '<p>Work on your diagrams instead.</p>' }]],
  [/discussion_topics/, topics],
  [/announcements/, [{ ...topics[1], id: 39, title: 'No class on Thursday', context_code: 'course_1', message: '<p>Work on your diagrams instead.</p>' }]],
  [/courses\/\d+\/(users)/, [{ id: 91, name: 'Dr. Example', enrollments: [{ type: 'TeacherEnrollment' }] }, { id: 5, name: 'Another Student', enrollments: [{ type: 'StudentEnrollment' }] }]],
  [/courses\/\d+\/enrollments/, [{ grades: { current_score: 88.5, current_grade: 'B+' } }]],
  [/courses\/\d+\/pages$/, [{ url: 'why-scale-out', title: 'Why scale out?', updated_at: at(-5) }]],
  [/courses\/\d+\/folders/, [{ id: 61, name: 'course files', full_name: 'course files', files_count: 2 }]],
  [/courses\/\d+\/files/, [{ id: 71, folder_id: 61, display_name: 'week-3-slides.pdf', size: 1200000, 'content-type': 'application/pdf', updated_at: at(-5) }]],
  [/\/conversations/, [{ id: 81, subject: 'Lab groups', last_message: 'See you on Tuesday.', last_message_at: at(-1), participants: [me, { id: 91, name: 'Dr. Example' }], workflow_state: 'unread' }]],
  [/api\/v1\/courses(\?|$)/, courses],
];
module.exports = () => new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    const hit = routes.find(([re]) => re.test(req.url));
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(hit ? hit[1] : []));
  });
  server.listen(0, '127.0.0.1', () => resolve({ url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }));
});
