# Manual verification (not yet executed)

Record browser/version, OS, game URL and observations. Disable older copies.

- [ ] Load unpacked without manifest or service-worker errors.
- [ ] Game in foreground: AUTO; switch tab: ON; return: AUTO.
- [ ] Switch to another application and minimize browser: ON; restore: AUTO.
- [ ] Open two game tabs; verify only background tabs are connected.
- [ ] Cycle AUTO → ON → OFF → AUTO from any tab; verify ON stays connected on return and OFF disconnects all tabs.
- [ ] Verify selected mode persists across refresh and browser restart.
- [ ] Navigate away or close tab; verify debugger disconnects.
- [ ] Cancel debugger via browser warning; verify manual pause.
- [ ] Repeat with Edge and Chrome; inspect ERR tooltip and extension console.
- [ ] Compare foreground and background battle counts over at least 15 minutes, with and without extension, under equivalent conditions.

A successful debugger connection alone is not evidence of successful keep-alive.
