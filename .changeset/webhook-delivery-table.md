---
"@thrivestream/shared": minor
---

Add the `webhook_delivery` table (migration `0022`), which records each accepted signed webhook delivery so a replay inside its signature window can be ignored
