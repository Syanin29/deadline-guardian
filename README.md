# Deadline Guardian — a secret-less personal agent on a Fly.io Sprite
**Fly.io Hack-mas 2026 (26 Dec 2026 – 1 Jan 2027) · solo**

I hunt hackathons/bounties solo; missing one deadline costs more than any
tool. Deadline Guardian lives on a Sprite, wakes on request, and answers one
question: *what expires next, and what is it worth?* It enriches the digest
with open GitHub issues read through a **Sprites connector** — the GitHub
token stays in Fly's gateway and never enters the Sprite.

The demo's punchline is a built-in **secret audit**: the agent scans its own
environment and proves `PASS: no provider secret in sprite env`. A prompt
injection cannot leak a key that was never in the room — that is exactly the
Sprites connector thesis, demonstrated instead of asserted.

## Run
```bash
node agent.mjs            # dry-run digest (labelled as such)
node --test test.mjs
# On a Sprite: sprite-env connectors find github  -> set CONNECTOR_GATEWAY_BASE_URL
CONNECTOR_GATEWAY_BASE_URL=<gateway_base_url> node agent.mjs --serve
```
No dependencies, no card, no keys in code or env.
