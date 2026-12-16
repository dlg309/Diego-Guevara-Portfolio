import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const projects = JSON.parse(readFileSync('src/content/projects.json', 'utf8'));
const images = projects.flatMap(project => [project.image, ...(project.gallery || [])]).filter(Boolean);

test('wide screenshots have a 640px WebP thumbnail', () => {
  for (const image of images.filter(item => item.width > 700 && /\.(png|jpe?g)$/i.test(item.src))) {
    const thumbnail = image.src.replace('./assets/', 'public/').replace(/visuals\/([^/]+)\.(png|jpe?g)$/i, 'visuals/thumbs/$1.webp');
    assert.ok(existsSync(thumbnail), `${image.src} needs ${thumbnail} (npm run assets:thumbs)`);
  }
});

test('demo videos stay small enough to stream and to host anywhere', () => {
  for (const project of projects.filter(item => item.demoVideo?.src)) {
    const file = project.demoVideo.src.replace('./assets/', 'public/');
    assert.doesNotMatch(file, /\s/, 'video file names must not contain spaces');
    const video = readFileSync(file);
    assert.ok(video.length < 25 * 1024 * 1024, `${file} must stay under 25 MiB`);
    const head = video.subarray(0, 4096).toString('latin1');
    const moov = head.indexOf('moov');
    const mdat = head.indexOf('mdat');
    assert.ok(moov !== -1 && (mdat === -1 || moov < mdat), `${file} must be encoded with -movflags +faststart`);
  }
});
