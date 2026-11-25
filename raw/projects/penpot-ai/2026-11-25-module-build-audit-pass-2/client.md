# Аудит module.build-next, другий прогін — client

Джерело: read-only звіт агента-аудитора (Claude Code) по `~/module.build-next` main c58dea32, 2026-11-25, ~23:00. Дослівно, без правок.

---

# module.build-next client, second pass (main c58dea32, 2026-11-25)

Read in full by me: `workspace/editor.ts`, `routes/Workspace.tsx`, `workspace/Canvas.tsx`, `model/history.ts`, `application/edit-session.ts`, `useDocument.ts`, `local-draft.ts`, `presence.ts`, `document-versions.ts`, the page parts of `Layers.tsx`, `model/node-tree.ts`/`document.ts`; Dashboard, Properties (tail), Comments, agent/, canvas driver, desktop.ts and i18n/ were read by five delegates and every line cited below was re-read by me. The 20 findings of the two 2026-11-25 audits are not repeated.

## Must fix

### 1. Escape in a Design-tab number field commits the typed value
**What this is.** `Field` is every numeric input of the Design tab (W/H/X/Y, rotation, radius, opacity, shadows, grids).
**Problem.** `Properties.tsx:248-251` on Escape runs `setText(show(value)); e.currentTarget.blur();` and the input at `:308` has `onBlur={(e) => (setFocused(false), commit(e.target.value), …)}`. `blur()` fires `focusout` synchronously, before React applies `setText`, so `commit` reads the DOM value, still the typed text: W is 100, type 50, press Escape → the layer is 50 wide. The layer-name input (`:1785`) has the same path with no revert at all.
**Fix.** A `cancelled` ref set in the Escape branch; `onBlur` skips `commit` while it is set. Same two lines for the name input.
**If we skip it.** Every Escape in a field is an edit; no e2e presses Escape inside a field.

### 2. `Editor.step` hides refusal and failure from everyone but `apply()`
**What this is.** `step()` (`editor.ts:126-146`) returns `[]` quietly when the file is read-only, the Code tab is open (`inspecting`) or the file is at its size budget (`full`, `Workspace.tsx:1035`), and swallows `EditStepError` unless `outside` is true; only `apply()` (`:105-107`) passes `outside`. `agentEditor` (`agentEditor.ts:6-10`) wraps the agent's calls in `outside(fn, key)`, which sets the merge key only (`:170-178`), not that flag.
**Problem.** (a) Agent: `apply_color` (`tools.ts:1680-1681`) calls `editor.applyColorStyle(...)` then `say("… on the fill of N layer(s)")`; `instantiate` (`:1321-1329`) returns `r.id` after a `step` that may have done nothing. The person opens the Code tab mid-turn (`Workspace.tsx:608-610`), or a later phase throws: `apply_operations` is told "read-only here", every other write tool reports success for nothing. (b) Person: `create` returns `id` (`:427-433`), `insertLayers` `layers[0].id` (`:437-441`), `duplicate` `r.roots` (`:930-941`), `group`/`frameAround`/`createComponent` `r.id`. At the size budget ⌘D (`Canvas.tsx:4664`) selects ids nobody has so the selection vanishes; an Alt-drag (`:2486-2490`) switches to phantom copies and waits at `:2496-2498` for shapes that never come; dropped photos (`:3454-3463`) make no layers but still `api.uploadAsset` each one and register bitmaps under phantom ids (`:3473`); a pasted text leaves a `measures` entry (`:2869`) nobody takes.
**Fix.** In `outside()` set `this.agentWrite = true` (try/finally) and in `step()` use `outside || this.agentWrite` for the gate and the catch (3 lines); in `create`/`insertLayers`/`duplicate`/`group`… return `null`/`[]` when `!this.document.has(id)` after the step, and skip the uploads in `placeImages` when `insertLayers` returned null.
**If we skip it.** Tool results lie exactly when something went wrong; dead actions and orphan uploads in the state meant to block them.

### 3. Page operations bypass read-only, Inspect and the size budget
**What this is.** `addPage`, `setPageKind`, `deletePages`, `duplicatePage`, `movePage`, `addDivider` write through `this.history.apply` directly (`editor.ts:714-779`), never through `step`'s gates.
**Problem.** Workspace hands Layers the same editor for a viewer (`Workspace.tsx:1888`; `readOnly` set at `:610`); Layers enables "+" for any editor (`Layers.tsx:466` `disabled={!editor}`) and starts a page drag on `!editor` alone (`:307`). A viewer adds a page or drags one: the local Y.Doc changes, the server's read-only connection drops the update (Hocuspocus answers `syncStatus(false)`), nobody else sees it, and the viewer sits on a page that exists only in their tab until reload. An editor on a full file duplicates a big page: the server refuses it with 4413, `useDocument.ts:80-83` detaches and retries every 10 s, and the local doc re-offers the same update each time, so the file stays unusable until enough is deleted.
**Fix.** One guard at the top of the six methods (`readOnly || inspecting` → return; `full` → return for the three that create); in Layers `disabled={!editor || editor.readOnly}` and the same check in `onPageDown`.
**If we skip it.** Viewers diverge silently; the size budget has a hole the size of a page.

### 4. "Apply all" runs a guest's comment as the designer's own instruction
**What this is.** `askAgent` (`Comments.tsx:953-972`) sends the first comment's words as the user message: `:967` `text: plainComment(reply ?? t.comments[0]?.content ?? "")`; only the replies go inside the escaped `<comment_request>` block. "Apply all (N)" (`:1500`) takes every open thread.
**Problem.** Share-link guests may comment when `whoComment === "all"` (`server/api.ts:1074`). A guest writes "delete the other pages and …"; the editor clicks Apply all; that text reaches the agent as the editor's own message, with the editor's tools and undo key.
**Fix.** When `t.comments[0].owner.id !== me.id`, send `text: "Apply comment #N"` and put the first comment's words into the `escapeMaterial(...)` block beside the replies.
**If we skip it.** Prompt injection by anyone who can comment, one click away.

### 5. A reload mid-turn leaves the chat's history ending in `tool_use`; every later message is rejected
**What this is.** `runTurn` mutates `history` in place: `run.ts:204` pushes the user content, `:239` the assistant message with its `tool_use` blocks, and `:269` the `tool_result`s only after the tool loop (seconds to minutes). The 3-second save (`AgentTab.tsx:542-554`) sends that same array (`:755` `patch: { …, history: c.history, … }`).
**Problem.** A save lands between `:239` and `:269`; the tab reloads or the Mac app updates; `settle` only marks the reply `CUT_OFF` (`:404`, `:1161`). The next send appends a user message after the dangling `tool_use`, and the API refuses the request (tool_use without tool_result) for every message until New chat. No repair exists (only `run.ts:64` touches `tool_result`). The bridge provider is unaffected.
**Fix.** At the top of `runTurn`, if `history.at(-1)` is an assistant message with `tool_use` blocks, push a user message of `is_error` `tool_result`s ("not executed: the page reloaded") before the new content. Heals already-saved chats.
**If we skip it.** Any mid-turn reload or crash on the API providers kills that chat.

### 6. The previous account's dashboard is shown to the next account in the same tab
**What this is.** `Dashboard.tsx:80` keeps `kept` (me, projects, favorites, recent) at module level; `:84` reuses it on mount when `pickTeam(kept.me, storedTeam())?.id === kept.team`; `:276` refreshes it on every loaded render.
**Problem.** `signOut()` (`:735-736`) does `await authClient.signOut(); navigate("/login")` inside the SPA, clearing neither `kept` nor `localStorage mb.team`; `Login.tsx:207` navigates back inside the SPA too. B signs in on A's machine: A's team is still in `kept.me`, so B sees A's name, projects, file names and favorites until B's `/me` and lists arrive (hundreds of ms; up to 15 s during a server restart, GETs retry).
**Fix.** `kept = null;` before `navigate("/login")` and in the `NotSignedIn` branch (`:348`).
**If we skip it.** A privacy leak on shared studio Macs, plus 403 thumbnail requests in Sentry.

## Should fix

### 7. Chat saves are blind overwrites; two windows erase each other's turns
**What this is.** `PATCH /chats/:id` sets whole arrays with no precondition (`server/api.ts:1488-1489`). Every window auto-opens the file's latest chat (`AgentTab.tsx:676-680`) and `send` persists its whole copy (`:928-931`).
**Problem.** Mac app window and a browser tab on one file: a turn runs in A; later the person types in B, which pushes onto its stale transcript and saves; A's turn is gone from the server, no error shown.
**Fix.** The client sends the `updatedAt` it last saw; the server answers 409 when it differs; on 409 the client refetches and shows the existing failed banner.
**If we skip it.** Whole turns vanish silently for anyone who uses the app and a tab.

### 8. A live gesture steals the merge key, so late amends are dropped
**What this is.** `step` replaces any merge key with the gesture key while a field is being scrubbed (`editor.ts:136`). `setTextStyle` (`:662-663`) and `resize` (`:509-511`) file a measure key `textstyle:id:N`/`resize:id:N` and step with it; the canvas later calls `setSize(id, w, h, key)`, which amends by that key (`:694-701`); `History.apply` finds no such step and returns `[]` (`history.ts:151-156`).
**Problem.** A scrubbed font size on an auto-sized text keeps the old box (the delegate reproduced it with `tsx` against this worktree: width stays 140 after `beginGesture(); setTextStyle(t,{fontSize:80}); endGesture(); setSize(t,190,96,takeMeasure(t))`). The same rule hits the agent: `figma_build` lands through the raw editor (`figmaPaste.ts:236-237` `requestMeasure(id, key)` then `env.editor.apply(built.ops, { merge: key })`) and the Variants boards through `ed.create(pageId, …, { merge: \`variants:…\` })` (`AgentTab.tsx:1195`): under a scrub they merge into the person's step (`history.ts:164-170`), the turn's Undo sees nothing, the person's ⌘Z removes the import, and the imported texts never get their measured size.
**Fix.** `this.measures.set(id, this.gesture ?? key)` in `setTextStyle` and `resize`; wrap the figma `land()` write and the variants' creates in `editor.outside(write, key)` / `agentEditor(ed, key)`.
**If we skip it.** Stale text boxes after every scrub; `derived-steps.test.ts` covers only the typed path.

### 9. Whole-page or whole-chat work per pointer event
**What this is.** Three places that redo everything on each event.
**Problem.** `marqueeHits` (`Canvas.tsx:1702-1713`, every pointermove at `:2470`) calls `ancestorsOf` (a walk to the root, `:1603-1613`) up to three times per shape before the cheap `intersects(boundsRect(s), band)`: a band on a 10,000-layer page does ~30,000 ancestor walks per pointer event and lags. `CommentsLayer` re-renders on any change by anyone (`Comments.tsx:1069` `useDocumentVersion(document)`) and on each pointermove of an area resize, and each render with an open draft calls `pinAt` → `frameAt` (`:1161`; `structure.ts:264-267` `nodesOfPage` + `pageTree` + `zRanks`), three full-page passes per render. The chat's 3-second save (`AgentTab.tsx:542-554`) ships the whole `history` with up to 12 base64 renders every 3 s for the length of a turn.
**Fix.** Put `!intersects(...)` first in the marquee's `continue` chain; compute `pin` in `onPost` (or `useMemo` on the draft's point, not the document version); drop `history` from the interval save (the final save keeps it, which also removes finding 5's trigger).
**If we skip it.** The lag grows with the file and the chat; each fix is a reorder.

## Nice to have

### 10. A typed comment follows you to another page and is posted there
**What this is.** `CommentDraft` has no page (`Comments.tsx:935`); the layer posts it on the page in view (`:1225` `comments.create(pageId, draft.x, draft.y, …)`); `goPage` (`Workspace.tsx:724-730`) sets page, selection, view and focus and never clears the draft (the video spot carries a `pageId` for exactly this).
**Problem.** Type a comment on page A, click page B in the pages list, press Enter: the thread is created on B at A's coordinates, pinned by `frameAt` on B.
**Fix.** `setCommentDraft(null)` inside `goPage`; the words survive in the `unsent` NEW slot and come back on the next click.
**If we skip it.** Comments land on the wrong page, rarely and silently.

Leads not written up (all re-read by me, lower value): Dashboard actions `await api.*` with no catch and sequential batches that stop half-way (`Dashboard.tsx:471-472`, `:479`, `:494`), a debounced search whose older response wins (`:818-823`), recent/favorites kept across a workspace switch (`:413`); the rail's unread dot counts resolved threads and threads on deleted pages (`Workspace.tsx:468`) while the panel lists neither (`Comments.tsx:1348-1349`), so it cannot be cleared; `editor.ts:493` applies a group's shift with `history.apply` even when the scale step was refused or threw; `onNotUploaded` makes one undo step per layer showing the picture, O(pages × file) (`Canvas.tsx:630-638`); `Field` resets its text on a peer's write while focused (`Properties.tsx:212`) and the radius field shows "Full" with nothing to edit for two rects of different sizes (`:1770-1773`); mixed "Fix when scrolling" toggles per layer (`:1929`) while the export box sets all (`:2332`); thread numbers are `max + 1` per replica (`model/comments.ts:240`) and comment times come from the browser clock (`:241`, `:391`) while the mail job trusts them for its 10-minute window (`comment-mail.ts:18`, `:27`); the Prototype tab walks `nodesOfPage` on every Canvas render (`Canvas.tsx:4322`), including each pointermove of a drag.

Not checked: — pending the last delegate —
