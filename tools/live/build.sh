#!/bin/sh
# Makes live/engine.js from engine.js, rig.js, fx.js and three.js. Only needed after a change to one of them.
#   sh tools/live/build.sh        (fetches esbuild and three into a temporary folder)
set -e
here=$(cd "$(dirname "$0")" && pwd); tmp=${TMPDIR:-/tmp}/lantern-live; mkdir -p "$tmp"; cd "$tmp"
[ -d node_modules/three ] || { npm init -y >/dev/null; npm i --silent esbuild@0.25 three@0.186; }
NODE_PATH="$tmp/node_modules" ./node_modules/.bin/esbuild "$here/engine.js" --bundle --minify --format=iife --target=es2021 --legal-comments=inline --outfile="$here/../../live/engine.js"
