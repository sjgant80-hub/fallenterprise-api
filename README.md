# @ai-native-solutions/fallenterprise-api

HTTP API (Express) exposing [FallEnterprise](https://sjgant80-hub.github.io/fallenterprise/) as a set of JSON endpoints. Dockerised. Wraps [`@ai-native-solutions/fallenterprise-sdk`](https://github.com/sjgant80-hub/fallenterprise-sdk).

## Run

### npm

```bash
npm install
npm start
# → [fallenterprise-api] v1.0.0 listening on :8787
```

### Docker

```bash
docker build -t fallenterprise-api .
docker run --rm -p 8787:8787 fallenterprise-api
```

### docker compose

```bash
docker compose up -d
```

## Endpoints

| Method | Path | Body / Notes |
|---|---|---|
| GET | `/health` | Liveness |
| GET | `/` | Self-describing endpoint index |
| GET | `/tiers` | List all four tiers |
| GET | `/tiers/:key` | Tier by id (`starter`), name, or index (`0`-`3`) |
| GET | `/blueprint` | 5-stage delivery blueprint |
| GET | `/deployments` | 5 deployment options ranked by sovereignty |
| GET | `/questions` | 6 assessment questions |
| GET | `/faq` | FAQ entries |
| POST | `/assess` | `{ answers: [0-3, 0-3, 0-3, 0-3, 0-3, 0-3] }` |
| POST | `/roi` | `{ saas_monthly, headcount, hourly_rate, productivity_pct, investment }` |
| POST | `/report` | `{ company?, answers, roi_inputs }` full transformation report |

## Curl examples

```bash
# health
curl -s http://localhost:8787/health

# tier lookup
curl -s http://localhost:8787/tiers/sovereign

# assess
curl -s -X POST http://localhost:8787/assess \
  -H 'content-type: application/json' \
  -d '{"answers":[2,2,1,2,2,2]}'

# ROI
curl -s -X POST http://localhost:8787/roi \
  -H 'content-type: application/json' \
  -d '{"saas_monthly":1200,"headcount":20,"hourly_rate":28,"productivity_pct":15,"investment":50000}'

# full report
curl -s -X POST http://localhost:8787/report \
  -H 'content-type: application/json' \
  -d '{"company":"Acme","answers":[2,2,1,2,2,2],"roi_inputs":{"saas_monthly":1200,"headcount":20,"hourly_rate":28,"productivity_pct":15}}'
```

## Licence

MIT © AI Native Solutions
