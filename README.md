<div align="center">

<h1>🎓 PathwayAI — Study Abroad Copilot</h1>

<p><strong>Agentic full-stack platform guiding Indian students from profile building → university admission → loan readiness.</strong></p>

<img src="https://img.shields.io/badge/FullStack-React%20%2B%20Node.js-blue?style=for-the-badge" />
<img src="https://img.shields.io/badge/AI-Powered-purple?style=for-the-badge" />
<img src="https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge" />

</div>

<hr/>

<h2>🚀 Overview</h2>

<p>
<strong>PathwayAI</strong> is an intelligent, agent-driven study abroad assistant designed specifically for Indian students.  
It automates the entire journey — from profile evaluation to university selection and loan eligibility — without requiring manual consultancy.
</p>

<ul>
<li>🎯 Personalized study abroad roadmap</li>
<li>🤖 AI-powered decision support</li>
<li>💰 Financial readiness insights</li>
<li>📊 End-to-end student journey tracking</li>
</ul>

<hr/>

<h2>✨ Core Features</h2>

<table>
<tr><th>Feature</th><th>Description</th></tr>

<tr>
<td><strong>🧾 Onboarding</strong></td>
<td>Create a structured student profile including academics, goals, and preferences</td>
</tr>

<tr>
<td><strong>📊 Dashboard</strong></td>
<td>Track progress across the entire study-abroad journey with insights</td>
</tr>

<tr>
<td><strong>🌍 Dream Path</strong></td>
<td>AI generates 6 universities + application timeline + budget + ROI analysis</td>
</tr>

<tr>
<td><strong>✅ Tasks</strong></td>
<td>Dynamic, AI-generated action checklist tailored to the student</td>
</tr>

<tr>
<td><strong>💬 AI Copilot</strong></td>
<td>Context-aware chatbot with memory of full student profile</td>
</tr>

<tr>
<td><strong>💰 Loan Score</strong></td>
<td>Real-time loan eligibility score with interactive controls (GRE, finances)</td>
</tr>

</table>

<hr/>

<h2>🧠 System Architecture</h2>

<pre>
pathwayai/
│
├── backend/      → Express.js API (Port 3001)
└── frontend/     → React + Vite (Port 5173)
</pre>

<p>
The system follows a <strong>client-server architecture</strong> with an AI layer integrated into backend services for decision-making and personalization.
</p>

<hr/>

<h2>⚙️ Tech Stack</h2>

<h3>Frontend</h3>
<ul>
<li>React (Vite)</li>
<li>JavaScript</li>
<li>Custom UI Components</li>
</ul>

<h3>Backend</h3>
<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>REST APIs</li>
</ul>

<h3>AI Layer</h3>
<ul>
<li>Anthropic API (Claude)</li>
<li>Context-aware prompt engineering</li>
</ul>

<hr/>

<h2>🚀 Quick Start</h2>

<h3>1️⃣ Backend Setup</h3>

<pre>
cd backend
cp .env.example .env   # Add ANTHROPIC_API_KEY
npm install
npm run dev
</pre>

<h3>2️⃣ Frontend Setup</h3>

<pre>
cd frontend
cp .env.example .env
npm install
npm run dev
</pre>

<p>Open 👉 <strong>http://localhost:5173</strong></p>

<hr/>

<h2>🔌 API Endpoints</h2>

<table>
<tr><th>Method</th><th>Endpoint</th><th>Description</th></tr>

<tr><td>POST</td><td>/api/profile</td><td>Create student profile</td></tr>
<tr><td>PATCH</td><td>/api/profile/:id</td><td>Update profile</td></tr>
<tr><td>POST</td><td>/api/dreampath/generate</td><td>Generate university plan</td></tr>
<tr><td>POST</td><td>/api/chat/message</td><td>AI chat interaction</td></tr>
<tr><td>POST</td><td>/api/loan/score</td><td>Calculate loan score</td></tr>
<tr><td>POST</td><td>/api/tasks/generate</td><td>Generate task list</td></tr>

</table>

<hr/>

<h2>🏗️ Production Readiness</h2>

<ul>
<li>Replace in-memory store with <strong>PostgreSQL / Supabase</strong></li>
<li>Configure environment variables properly</li>
<li>Set <code>NODE_ENV=production</code></li>
<li>Secure API keys and endpoints</li>
</ul>

<hr/>

<h2>🌟 Key Highlights</h2>

<ul>
<li>End-to-end automation of study abroad journey</li>
<li>Agentic AI architecture (not just chatbot)</li>
<li>Financial + academic planning in one system</li>
<li>Scalable backend design</li>
</ul>

<hr/>

<h2>📄 License</h2>

<p>MIT License</p>

<hr/>

<div align="center">

<h3>🚀 PathwayAI — Making Study Abroad Smarter</h3>

<p>If you found this project useful, consider ⭐ starring the repository.</p>

</div>
