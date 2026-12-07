# Server Setup Steps (`omp` + Local Qwen + Cron)

Follow these steps on your Linux + K3s server to schedule the autonomous daily check at **06:00 AM**.

## 1. Create the Agent Directory
```bash
sudo mkdir -p /opt/ai-tarot-agent
sudo cp omp/AGENTS.md /opt/ai-tarot-agent/AGENTS.md
sudo cp omp/run-daily.sh /opt/ai-tarot-agent/run-daily.sh
sudo chmod +x /opt/ai-tarot-agent/run-daily.sh
```

## 2. Configure the Endpoint (and Optional Model / Token)
Edit `/opt/ai-tarot-agent/run-daily.sh`:
- Set `TAROT_ORACLE_URL` to your K3s Ingress or Service URL (e.g. `https://tarot.brose.local/api/reports` or `http://127.0.0.1:<nodePort>/api/reports`).
- If you enabled `API_TOKEN` in `k8s/deployment.yaml`, uncomment and set `API_TOKEN`.
- If `omp` needs an explicit model flag, add `--model <your-qwen-27b-model>` to the `omp -p` command.

## 3. Test Manually First
```bash
/opt/ai-tarot-agent/run-daily.sh
```
Check that it finishes cleanly and a new card appears in the Tarot Oracle UI.

## 4. Schedule Daily Cron at 06:00 AM
Open crontab:
```bash
crontab -e
```
Add:
```cron
0 6 * * * /opt/ai-tarot-agent/run-daily.sh >> /var/log/ai-tarot-agent.log 2>&1
```

## 5. Inspect Logs Anytime
```bash
tail -n 100 /var/log/ai-tarot-agent.log
```
