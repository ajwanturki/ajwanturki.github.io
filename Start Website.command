#!/bin/bash

cd "$(dirname "$0")"

url="http://127.0.0.1:8000/"
if curl --silent --fail "$url" | grep -q 'class="hero"'; then
    open "$url"
    exit 0
fi

python3 -m http.server 8000 --bind 127.0.0.1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT

ready=false
for _ in {1..40}; do
    if curl --silent --fail "$url" | grep -q 'class="hero"'; then
        ready=true
        break
    fi
    sleep 0.25
done

if [ "$ready" != true ]; then
    echo "The website server did not start. Check whether port 8000 is already in use."
    exit 1
fi

open "$url"
echo "The website is running at $url. Press Control-C to stop the server."
wait "$server_pid"
