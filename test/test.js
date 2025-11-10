const assert = require('assert');
const path = require('path');

// require the module under test
const { getWeather } = require(path.resolve(__dirname, '..', 'index.js'));

(async () => {
  try {
    // This is an integration-like test that requires network access.
    const res = await getWeather('London');
    assert(res && typeof res === 'object', 'Result should be an object');
    assert('tempC' in res, 'tempC should be present');
    assert('desc' in res, 'desc should be present');
    console.log('OK - fetchWeather returned expected fields for London');
    process.exit(0);
  } catch (err) {
    console.error('TEST FAILURE:', err && err.message ? err.message : err);
    process.exit(1);
  }
})();
