import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { officialForecastUrl } from '../src/lib/weather.ts';

const home = readFileSync('dist/index.html', 'utf8');
assert.ok(home.includes(officialForecastUrl));
assert.ok(!home.includes('open-meteo'));
assert.ok(!home.includes('data-weather-url'));
