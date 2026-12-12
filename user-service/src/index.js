const { config } = require('./config');
const logger = require('./config/logger');
const express = require('express');
const app = express();
const reqlogger = require('./middlewire/req.middlewire');

app.use(reqlogger);

app.get('/', (req, res) => {
    res.send('Hello from user-service!');
});
app.get('/health', (req, res) => {
    res.send('user-service is healthy!');
})
app.listen(config.PORT, () => {
    logger.info(`${config.SERVICE_NAME} is running on port ${config.PORT}`);
}
)