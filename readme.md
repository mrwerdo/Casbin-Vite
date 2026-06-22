# Casbin + Vite example

```
npx wrangler init
npm install casbin
npm install -D vite @cloudflare/vite-plugin wrangler
```

Then follow the instructions here... https://developers.cloudflare.com/workers/vite-plugin/get-started/

This results in following crash:
```
npm run dev

> workers-casbin@0.0.0 dev
> vite dev

error when starting dev server:
ReferenceError: require is not defined
    at runInRunnerObject (workers/runner-worker/index.js:107:3)
    at getWorkerEntryExportTypes (workers/runner-worker/index.js:246:24)
    at null.<anonymous> (workers/runner-worker/index.js:350:37)
    at maybeCaptureError (workers/runner-worker/index.js:51:10)
```