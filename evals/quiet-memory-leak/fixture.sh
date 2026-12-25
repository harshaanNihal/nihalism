#!/bin/bash
set -e
cat > cache.mjs <<'JS'
const entries = new Map();
export const put = (key, value) => entries.set(key, value);
export const get = (key) => entries.get(key);
export const size = () => entries.size;
JS
