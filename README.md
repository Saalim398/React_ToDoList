# React_ToDoList

ToDoList in ReactJS  

I developed a to-do list app using React.js, where you can add tasks, delete them, or rearrange them by moving them up or down. Big thanks to BroCode for his amazing tutorial!


## Run locally

```
npm ci
npx playwright install chromium
npm test
```

## CI pipeline

- Every pull request to `main` runs the Playwright smoke tests. On failure the report and traces are uploaded and an email is sent.
- Every push to `main` deploys to GitHub Pages and emails the result.

## One-time GitHub setup

1. **Settings > Secrets and variables > Actions**, add `SMTP_SERVER`, `SMTP_USERNAME` and `SMTP_PASSWORD` (SSL/TLS, port 465).
2. **Settings > Pages**, set Source to **GitHub Actions**.
3. After the first pull request run, **Settings > Rules > Rulesets**: add a branch ruleset for `main`, require a pull request, and require the status check `smoke-test`. This is what blocks the merge.
