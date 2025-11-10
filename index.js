#!/usr/bin/env node

const https = require('https');

function printUsageAndExit() {
  console.log('Usage: node index.js "City Name"');
  process.exit(1);
}

function fetchWeatherFromUrl(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'weather-cli (node)' } }, (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => {
          if (res.statusCode && res.statusCode >= 400) {
            return reject(new Error(`Request failed: ${res.statusCode}`));
          }
          try {
            const parsed = JSON.parse(raw);
            resolve(parsed);
          } catch (err) {
            reject(new Error('Failed to parse JSON response from weather service'));
          }
        });
      })
      .on('error', (err) => reject(err));
  });
}

async function getWeather(city) {
  if (!city || typeof city !== 'string') {
    throw new Error('City must be a non-empty string');
  }
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
  const data = await fetchWeatherFromUrl(url);

  if (
    !data ||
    !data.current_condition ||
    !Array.isArray(data.current_condition) ||
    data.current_condition.length === 0
  ) {
    const err = new Error(`Could not find weather for "${city}". Try a different city name.`);
    err.code = 'NO_WEATHER';
    throw err;
  }

  const current = data.current_condition[0];
  const tempC = current.temp_C;
  const desc = (current.weatherDesc && current.weatherDesc[0] && current.weatherDesc[0].value) || 'N/A';

  return { city, tempC, desc, raw: data };
}

// Export for programmatic use / tests
module.exports = { getWeather };

// CLI entrypoint when run directly
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    printUsageAndExit();
  }

  const city = args.join(' ');

  (async () => {
    try {
      const result = await getWeather(city);
      console.log(`Weather in ${result.city}: ${result.tempC}°C, ${result.desc}`);
    } catch (err) {
      if (err.code === 'NO_WEATHER') {
        console.error(err.message);
        process.exit(2);
      }
      console.error('Error:', err.message);
      process.exit(3);
    }
  })();
}
