# Weather CLI

Simple Node.js command-line application that fetches the current weather for a given city.

This project uses the free wttr.in JSON endpoint so no API key is required.

Usage

```
node index.js "London"
```

Or, after installing globally from this project folder:

```
npm install -g .
weather "New York"
```

Example output

```
Weather in London: 15C, Clear sky
```

API

This tool calls `https://wttr.in/<city>?format=j1` and parses the `current_condition` block from the JSON response.

Files

- `index.js` — CLI entrypoint and exported `getWeather(city)` function for programmatic use.
- `package.json` — project manifest. Provides a `weather` bin so the CLI can be installed globally.
- `test/test.js` — small integration test that verifies the CLI can fetch weather for London.

Error handling

- If no city is provided, the CLI prints usage and exits with code 1.
- If the API can't find weather for a city, the CLI prints a clear message and exits with code 2.
- Network or parsing errors exit with code 3 and print the error message.

Notes and next steps

- This project uses a free public API (wttr.in) that doesn't require keys. It's great for demos but has rate limits and may change output.
- Future improvements: add unit tests with mocked HTTP responses, support Fahrenheit, add better CLI flags (minimist/commander), and publish to npm.

License

MIT
