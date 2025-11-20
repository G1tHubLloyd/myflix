const express = require('express');
const cors = require('cors');
const path = require('path');

const moviesRouter = require('./routes/movies');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/movies', moviesRouter);

// Health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Root - helpful landing page so visiting / in a browser is informative
app.get('/', (req, res) => {
    res.send(`
		<html>
			<head><title>myFlix API</title></head>
			<body style="font-family: Arial, Helvetica, sans-serif; padding:20px;">
				<h1>myFlix API</h1>
				<p>Available endpoints:</p>
				<ul>
					<li><a href="/movies">/movies</a> &mdash; list of movies (JSON)</li>
					<li><a href="/health">/health</a> &mdash; health check (JSON)</li>
				</ul>
			</body>
		</html>
	`);
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`myFlix API listening on port ${port}`));
