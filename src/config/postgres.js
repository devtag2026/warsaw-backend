const { Client } = require('pg');
const config = require('./config');
const logger = require('./logger');

let client;

(async function initPostgres() {
	try {
		client = new Client(config.sqlDB);
		await client.connect();
		logger.info('Connected to PostgreSQL successfully');
	} catch (error) {
		logger.error('Failed to connect to PostgreSQL:', error);
		process.exit(1);
	}
})();

module.exports = { postgres: client };
