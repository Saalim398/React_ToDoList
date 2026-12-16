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

1. Alerts are sent from msaalimkhan1304@gmail.com. Create a Google app password for it (needs 2-Step Verification) and save it in **Settings > Secrets and variables > Actions** as `SMTP_PASSWORD`.
2. **Settings > Pages**, set Source to **GitHub Actions**.
3. After the first pull request run, **Settings > Rules > Rulesets**: add a branch ruleset for `main`, require a pull request, and require the status check `smoke-test`. This is what blocks the merge.
