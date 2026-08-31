'use strict';

const http = require('http');
const port = process.env.PORT || 3000;

const html = `
<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student Profile</title>
    <style>
      :root {
        --bg1: #071a2d;
        --bg2: #10233d;
        --card: rgba(15, 32, 52, 0.9);
        --line: rgba(150, 180, 220, 0.25);
        --text: #edf3ff;
        --muted: #b9c9dc;
        --accent: #52d8ff;
        --accent2: #7ef0c5;
        --shadow: rgba(0, 0, 0, 0.32);
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, var(--bg1), var(--bg2));
        color: var(--text);
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }

      .card {
        width: min(680px, 90vw);
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 22px;
        box-shadow: 0 20px 50px var(--shadow);
        padding: 36px 32px;
        position: relative;
        overflow: hidden;
      }

      .card::before {
        content: "";
        position: absolute;
        inset: 0 auto auto 0;
        width: 180px;
        height: 180px;
        background: radial-gradient(circle, rgba(82, 216, 255, 0.24), transparent 70%);
      }

      .tag {
        display: inline-block;
        margin-bottom: 16px;
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 12px;
        letter-spacing: 0.12em;
        font-weight: 700;
        background: rgba(126, 240, 197, 0.12);
        color: var(--accent2);
        border: 1px solid rgba(126, 240, 197, 0.25);
      }

      h1 {
        margin: 0 0 18px;
        font-size: clamp(2rem, 4vw, 3rem);
        letter-spacing: -0.05em;
      }

      .info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 16px;
        margin-top: 20px;
      }

      .item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--line);
        border-radius: 14px;
        padding: 16px 18px;
      }

      .label {
        display: block;
        font-size: 12px;
        color: var(--muted);
        letter-spacing: 0.08em;
        text-transform: uppercase;
        margin-bottom: 8px;
      }

      .value {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--text);
      }

      .footer {
        margin-top: 22px;
        color: var(--muted);
        font-size: 0.96rem;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="tag">DEVOPS DEMO</div>
      <h1>สวัสดีครับ! อารีวัฒน์</h1>
      <div class="info">
        <div class="item">
          <span class="label">เลขที่</span>
          <span class="value">2</span>
        </div>
        <div class="item">
          <span class="label">รหัสนักศึกษา</span>
          <span class="value">68319010009</span>
        </div>
      </div>
      <div class="footer">This page is running from Docker container</div>
    </main>
  </body>
</html>
`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

module.exports = server;
