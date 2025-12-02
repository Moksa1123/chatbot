const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 提供靜態文件
app.use(express.static(__dirname));

// 主頁路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'em925chatbot.html'));
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 Visit: http://localhost:${PORT}`);
});
