#!/bin/bash
set -euo pipefail

export PATH="/usr/local/bin:/usr/bin:/bin:$PATH"
export KUBECONFIG="${KUBECONFIG:-/etc/rancher/k3s/k3s.yaml}"

# Set this to your Tarot Oracle endpoint (Ingress, NodePort, or port-forward)
export TAROT_ORACLE_URL="${TAROT_ORACLE_URL:-http://127.0.0.1:3000/api/reports}"
# Optional: uncomment if API_TOKEN is enabled in k8s/deployment.yaml
# export API_TOKEN="replace-with-your-token"

cd /opt/ai-tarot-agent

# Run omp headlessly (-p / --print) using AGENTS.md in this directory.
# Optionally add: --model <your-qwen-model-id>
omp -p "Perform today's autonomous Linux & K3s self-care check and POST the Tarot report to $TAROT_ORACLE_URL per AGENTS.md."
