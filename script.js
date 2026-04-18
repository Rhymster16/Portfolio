const chatLog = document.getElementById('chatLog');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

const starter = `Yo, I'm AI-Rishab 👋 Ask me about my skills, projects, internships, or how I can help your team.`;
addMessage('bot', starter);

const responses = [
  {
    keys: ['skill', 'skills', 'stack', 'technology'],
    text: `I work across Data Analytics, AI Prompting, SEO, and Frontend. If you want clean dashboards, growth strategy, and solid UX in one person — that's me.`,
  },
  {
    keys: ['project', 'projects'],
    text: `Main projects: Diabetes Prediction (ML), Hospital Readmission Prediction, and EduChanakya startup idea for ERP+LMS workflows. Practical, impact-focused builds.`,
  },
  {
    keys: ['experience', 'intern', 'internship'],
    text: `I've worked as SEO Intern (Loosers/Lakn Design Technologies), Data Analytics Intern (Jam Analytics), Data Science Intern (Code Technologies), and AI/Prompt Intern (Vault of Codes).`,
  },
  {
    keys: ['hire', 'work', 'collab', 'collaboration'],
    text: `If we're collaborating, expect speed + clarity. I communicate simply, iterate fast, and keep outcomes measurable. Let's build something real.`,
  },
  {
    keys: ['hello', 'hi', 'hey'],
    text: `Hey! Good to have you here. Ask me anything about what I can build, optimize, or analyze.`,
  },
];

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage('user', text);
  chatInput.value = '';

  const lower = text.toLowerCase();
  const match = responses.find((r) => r.keys.some((k) => lower.includes(k)));

  const fallback = `Great question. Short version: I'm a builder who mixes analysis + creativity. Tell me your goal and I'll suggest the best plan.`;
  setTimeout(() => addMessage('bot', match ? match.text : fallback), 300);
});

function addMessage(type, text) {
  const item = document.createElement('div');
  item.className = `msg ${type}`;
  item.textContent = text;
  chatLog.appendChild(item);
  chatLog.scrollTop = chatLog.scrollHeight;
}

const ctx = document.getElementById('stockChart');
if (ctx && window.Chart) {
  const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, 'rgba(34, 211, 238, 0.35)');
  gradient.addColorStop(1, 'rgba(34, 211, 238, 0.03)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2022', '2023', '2024', '2025', '2026'],
      datasets: [
        {
          label: 'Overall Skill Growth Index',
          data: [25, 41, 58, 77, 96],
          borderColor: '#22d3ee',
          borderWidth: 3,
          pointRadius: 4,
          pointBackgroundColor: '#8b5cf6',
          tension: 0.35,
          fill: true,
          backgroundColor: gradient,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#e5e7eb' },
        },
      },
      scales: {
        x: {
          ticks: { color: '#cbd5e1' },
          grid: { color: 'rgba(148, 163, 184, 0.25)' },
        },
        y: {
          min: 0,
          max: 100,
          ticks: { color: '#cbd5e1' },
          grid: { color: 'rgba(148, 163, 184, 0.25)' },
        },
      },
    },
  });
}
