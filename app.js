const express = require('express');
const requestLogger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(requestLogger);

app.use('/api/profiles', profileRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});