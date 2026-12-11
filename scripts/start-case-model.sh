#!/usr/bin/env bash
set -euo pipefail
dir="$RUNNER_TEMP/case-inference"
mkdir -p "$dir"
cd "$dir"
curl -fsSL --retry 3 -o runtime.tgz https://github.com/ggml-org/llama.cpp/releases/download/b7974/llama-b7974-bin-ubuntu-x64.tar.gz
echo '8222130e3fabd29727fcfed8d32a9ec572666ed3e49755255a05d7393285e6e8  runtime.tgz' | sha256sum -c -
tar -xzf runtime.tgz
model="$HOME/.cache/voices-case/qwen2.5-3b-instruct-q4_k_m.gguf"
mkdir -p "$(dirname "$model")"
if [[ ! -f "$model" ]]; then
  curl -fsSL --retry 3 -o "$model.part" 'https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/7dabda4d13d513e3e842b20f0d435c732f172cbe/qwen2.5-3b-instruct-q4_k_m.gguf'
  mv "$model.part" "$model"
fi
echo "626b4a6678b86442240e33df819e00132d3ba7dddfe1cdc4fbb18e0a9615c62d  $model" | sha256sum -c -
server=$(find "$dir" -name llama-server -type f -print -quit)
export LD_LIBRARY_PATH="$(dirname "$server")"
"$server" -m "$model" -c 8192 -t "$(nproc)" --host 127.0.0.1 --port 8080 > "$dir/server.log" 2>&1 &
pid=$!
for _ in {1..90}; do
  if curl -fsS http://127.0.0.1:8080/health >/dev/null 2>&1; then exit 0; fi
  if ! kill -0 "$pid" 2>/dev/null; then cat "$dir/server.log"; exit 1; fi
  sleep 2
done
cat "$dir/server.log"
exit 1
