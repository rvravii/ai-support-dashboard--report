import { useMemo, useState } from 'react';

export default function AISupportWorkflowDashboard() {
  const [activePage, setActivePage] = useState('Dashboard');

  const [ticketForm, setTicketForm] = useState({
    title: '',
    category: 'Login',
    priority: 'Medium',
    status: 'Open',
  });

  const [tickets, setTickets] = useState([
    {
      id: 1001,
      title: 'Login Timeout Error',
      category: 'Authentication',
      priority: 'High',
      status: 'Open',
      repeated: true,
    },
    {
      id: 1002,
      title: 'Payment Sync Failure',
      category: 'Billing',
      priority: 'High',
      status: 'Investigating',
      repeated: true,
    },
    {
      id: 1003,
      title: 'CRM Integration Delay',
      category: 'Integration',
      priority: 'Medium',
      status: 'Resolved',
      repeated: false,
    },
  ]);

  const repeatedIssues = useMemo(() => {
    return tickets.filter((ticket) => ticket.repeated);
  }, [tickets]);

  const addTicket = () => {
    if (!ticketForm.title.trim()) return;

    const newTicket = {
      id: Date.now(),
      title: ticketForm.title,
      category: ticketForm.category,
      priority: ticketForm.priority,
      status: ticketForm.status,
      repeated: ticketForm.title.toLowerCase().includes('login'),
    };

    setTickets([newTicket, ...tickets]);

    setTicketForm({
      title: '',
      category: 'Login',
      priority: 'Medium',
      status: 'Open',
    });
  };

  const kpis = [
    { title: 'Total Tickets', value: tickets.length },
    { title: 'Repeated Issues', value: repeatedIssues.length },
    { title: 'AI Suggestions', value: '96' },
    { title: 'Pending QA', value: '31' },
    { title: 'Published KBs', value: '142' },
    { title: 'Support Quality Score', value: '89%' },
  ];

  const aiRecommendations = [
    {
      title: 'Create onboarding troubleshooting guide',
      confidence: '94%',
    },
    {
      title: 'Update billing screenshots for latest release',
      confidence: '87%',
    },
    {
      title: 'Merge duplicate KB articles for login issues',
      confidence: '90%',
    },
  ];

  const workflowSteps = [
    'Product Update',
    'Ticket Analysis',
    'AI Gap Detection',
    'KB Draft Generation',
    'QA Validation',
    'Publish & Analytics',
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white p-6 flex flex-col gap-6 shadow-2xl">
        <div>
          <h1 className="text-2xl font-bold">AI Support Portal</h1>
          <p className="text-slate-400 text-sm mt-1">
            Documentation Intelligence Platform
          </p>
        </div>

        <nav className="flex flex-col gap-3 text-sm">
          {[
            'Dashboard',
            'Tickets',
            'AI Insights',
            'Documentation Gaps',
            'Draft Articles',
            'QA Reviews',
            'Knowledge Base',
            'Analytics',
            'Settings',
          ].map((item) => (
            <button
              key={item}
              onClick={() => setActivePage(item)}
              className={`text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                activePage === item
                  ? 'bg-white text-slate-900 font-semibold shadow-lg scale-[1.02]'
                  : 'bg-slate-800 hover:bg-slate-700 text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-auto bg-slate-800 rounded-2xl p-4 border border-slate-700">
          <h2 className="font-semibold mb-2">AI Engine Status</h2>
          <div className="flex items-center justify-between text-sm">
            <span>Processing Tickets</span>
            <span className="text-green-400">Active</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">
              {activePage}
            </h1>
            <p className="text-slate-500 mt-2">
              Currently viewing the {activePage} module with AI-driven workflow automation.
            </p>
          </div>

          <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
            Generate AI Report
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {kpis.map((kpi) => (
            <div
              key={kpi.title}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200"
            >
              <p className="text-slate-500 text-sm">{kpi.title}</p>
              <h2 className="text-4xl font-bold text-slate-800 mt-3">
                {kpi.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Workflow Section */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              Workflow Pipeline
            </h2>
            <span className="text-sm text-slate-500">
              Current AI Processing Flow
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {workflowSteps.map((step, index) => (
              <div
                key={step}
                className="relative bg-slate-900 text-white rounded-2xl p-5 min-h-[120px] flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <p className="font-semibold text-sm leading-6 mt-4">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Repeated Issues */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Repeated Ticket Issues
              </h2>
              <button className="text-sm text-slate-600 hover:text-black">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {repeatedIssues.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-800 text-lg">
                        {item.title}
                      </h3>

                      <p className="text-sm text-slate-500 mt-2">
                        Category: {item.category}
                      </p>
                    </div>

                    <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                      {item.priority}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-sm text-slate-600">
                      {item.status}
                    </span>

                    <button className="bg-slate-900 text-white text-sm px-4 py-2 rounded-xl hover:scale-105 transition">
                      AI Analyze
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                AI Recommendations
              </h2>
              <button className="text-sm text-slate-600 hover:text-black">
                Refresh
              </button>
            </div>

            <div className="space-y-5">
              {aiRecommendations.map((rec) => (
                <div
                  key={rec.title}
                  className="bg-slate-100 rounded-2xl p-5"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-800 leading-7">
                        {rec.title}
                      </h3>

                      <p className="text-sm text-slate-500 mt-2">
                        AI confidence score: {rec.confidence}
                      </p>
                    </div>

                    <button className="bg-white border border-slate-300 px-4 py-2 rounded-xl text-sm hover:bg-slate-900 hover:text-white transition">
                      Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ticket Management Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Add Ticket
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter ticket title"
                value={ticketForm.title}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, title: e.target.value })
                }
                className="w-full border border-slate-300 rounded-2xl px-4 py-3"
              />

              <select
                value={ticketForm.category}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, category: e.target.value })
                }
                className="w-full border border-slate-300 rounded-2xl px-4 py-3"
              >
                <option>Login</option>
                <option>Billing</option>
                <option>Integration</option>
                <option>Support</option>
              </select>

              <select
                value={ticketForm.priority}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, priority: e.target.value })
                }
                className="w-full border border-slate-300 rounded-2xl px-4 py-3"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <select
                value={ticketForm.status}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, status: e.target.value })
                }
                className="w-full border border-slate-300 rounded-2xl px-4 py-3"
              >
                <option>Open</option>
                <option>Investigating</option>
                <option>Resolved</option>
              </select>

              <button
                onClick={addTicket}
                className="w-full bg-slate-900 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Add Ticket
              </button>
            </div>
          </div>

          <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 overflow-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Live Ticket Data
              </h2>

              <span className="text-sm text-slate-500">
                Dummy real-time dataset
              </span>
            </div>

            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 text-left text-sm text-slate-500">
                  <th className="pb-4">ID</th>
                  <th className="pb-4">Title</th>
                  <th className="pb-4">Category</th>
                  <th className="pb-4">Priority</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4">AI Detection</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="py-4">#{ticket.id}</td>
                    <td className="py-4 font-medium">{ticket.title}</td>
                    <td className="py-4">{ticket.category}</td>
                    <td className="py-4">{ticket.priority}</td>
                    <td className="py-4">{ticket.status}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          ticket.repeated
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {ticket.repeated
                          ? 'Repeated Issue'
                          : 'Unique Ticket'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* QA Queue */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Pending QA Reviews
            </h2>

            <div className="space-y-4">
              {[
                'Billing KB Update',
                'New CRM Troubleshooting Article',
                'Release Notes Validation',
              ].map((item) => (
                <div
                  key={item}
                  className="border border-slate-200 rounded-2xl p-4"
                >
                  <p className="font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Support Quality */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Support Quality Analysis
            </h2>

            <div className="space-y-5">
              {[
                ['Accuracy', '92%'],
                ['Completeness', '88%'],
                ['Tone & Professionalism', '91%'],
                ['Documentation Usage', '69%'],
              ].map(([label, score]) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{label}</span>
                    <span>{score}</span>
                  </div>

                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 rounded-full"
                      style={{ width: score }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-5">AI Insights</h2>

            <div className="space-y-5 text-sm leading-7 text-slate-300">
              <p>
                Login timeout issues increased by 34% after the latest product
                release.
              </p>

              <p>
                Billing-related tickets decreased after KB article update.
              </p>

              <p>
                AI recommends improving onboarding documentation for new users.
              </p>

              <button className="w-full bg-white text-slate-900 py-3 rounded-2xl font-semibold hover:scale-105 transition">
                View Detailed Insights
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
