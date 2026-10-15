# Otie — дослідження конкурентів (2026-10-15)

Звіти трьох агентів-дослідників, зібрані 2026-10-15 на запит Богдана «досліди що нового в конкурентах» (зі скриншотів
Summit AI Notes 1.12). Період — середина липня → середина жовтня 2026. Позначки «(unverified)» — від агентів. Копія тих
самих нотаток лежить у репо Otie: `macos/release-audit-2026-10-15/10-*.md`, `11-*.md`, `12-*.md`.


## Competitor: Summit AI Notes (agent research 2026-10-15; pages in scratchpad/summit/, website repo clone scratchpad/summit-web/repo)

Release notes: https://summitnotes.app/docs/release-notes ; App Store id6754717420.
- 1.10 (2026-08-12): local MCP server (Claude Code etc., sign-in flow); Live Queries (standing chat question, recurring recaps); chat searches notes itself + cites sources, @-mention docs; tiered local chat (fast/strong model); always-on-top overlay pill with live transcript/notes/prep; auto-stop at meeting end; OpenRouter; NAS/external storage; API keys in Keychain.
- 1.11 (2026-09-13): remove misidentified speaker keeping lines; rotate iCloud sync encryption key; recording log; speaker attribution right in chat/assistants; recordings survive headphone plug/unplug.
- 1.12 (2026-10-11): Recently Deleted 30 days; screen capture off mid-call; system audio via macOS taps (no Screen Recording); declined-access detection; less CPU; real model download progress; Claude Desktop config fix; Stop button flicker fix.
- Business: data-flow self-review (07-30), direct download with Stripe licenses (09-15), Summit for Teams (09-17).
- Earlier: 1.0 2025-11-12 … 1.2 speaker ID + Parakeet (FluidAudio) … 1.6 calendar auto-record, echo removal … 1.7 de/es/ru UI … 1.8 Obsidian export, lifetime … 1.9 email summaries, menu-bar controls, screenshots … 1.9.1 screen video, Reminders, live recognition of known speakers (beta).
Features: STT whisper.cpp or Parakeet + on-device diarization; no Apple Speech. Local LLM llama.cpp (default) or MLX, 34 models (Qwen3/3.5/3.6, Gemma 4, Ministral 3, GPT-OSS-20B, Granite 4.0, GLM-4.7-Flash). Cloud: OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, OpenAI-compatible. Text only to cloud. 99+ languages, language per recording. **No live translation.** MCP server 127.0.0.1:8765/mcp, off by default, consent prompt or token; Claude Code/Codex plugin. Calendar auto start/stop, "Call ended?" prompt. Screenshots inline + screen video. Export: Markdown auto-export per folder, ZIP, audio, video, email, Reminders. E2E iCloud sync + iOS companion built but flagged off.
Pricing: trial 15 recordings; $12.99/mo, $89.99/yr, $149.99 lifetime; Stripe direct + App Store; Teams invoice.
Maker: solo founder Dmitrii Rozhkov, near Munich. "Client Meeting Notes That Never Leave Your Mac"; compliance pitch (GDPR, EU AI Act, HIPAA); public self-review admitting gaps (DB not app-encrypted, model checksums not verified). Site in 24 languages incl. Ukrainian, big SEO blog.
Reception: ~0 App Store ratings in US/DE/RU/GB/UA/ES; PH 26–37 upvotes (~May 2026); no Reddit/HN threads.
Next: "big relaunch" announced on PH; iCloud sync + iPhone companion in code.
Summit has / Otie lacks: calendar auto record/stop + prep; screenshots/screen video; MCP plugin ecosystem; Live Queries + library-wide cited chat; 7 cloud providers + llama.cpp; Reminders, email summaries, Markdown auto-export; audio/video import; Recently Deleted; live known-speaker recognition; bookmarks; paid model.
Otie has / Summit lacks: live translation teleprompter; per-phrase language detection limited to pair; Apple Speech; Ukrainian UI; multiple libraries (unverified for Summit).

## Competitors — meeting-notes apps, mid-Jul → mid-Oct 2026 (agent research 2026-10-15)

Headline: nobody shipped live translation of meeting audio inside a notes app this quarter — Otie's teleprompter still unique.

- Granola (granola.ai/updates, latest Oct 6): Jul 28 Apple Watch; Sep 2 32 languages "Multi-language" mode with auto switching (no translation); Oct 6 Snapshots (slide screenshots, via Accessibility permission, also explored for who-is-speaking); API v1.3–1.6 speaker me/them, transcript pagination, private notes, Spaces. GitHub granola-electron 404.
- Bluedot: nothing since May 27 2026 (2.1 Apple Watch recording, Claude sync).
- MacWhisper 15.6 (Oct 13): Jul 22 CLI `mw transcribe --speakers`; Sep 2 Gemini cloud transcription with code-switching 76 languages; Sep 14–24 live meeting transcript with speaker ID (default since Sep 24), retranscribe from separate mic/app tracks; Sep 16 Qwen3-ASR local 30 languages incl. live; Sep 23 Nvidia Nemotron/Sortformer v3 diarization up to 8 speakers; Oct 6 (15.4) CoreAudio taps on macOS 26 (System Audio Recording only), echo cancellation on for all, low-disk safe stop; Oct 13 auto stop 10 s after meeting ends.
- Otter: Jul 21 Live Assist (real-time coaching agent, Enterprise); Aug 26 50 % student discount; no translation/MCP news (MCP + desktop Apr 28).
- Fireflies: Sep 29 Fireflies Talk free unlimited dictation, 100+ languages, on-device storage; API password-protected sharing, Oct 10 higher rate limits shared with MCP server.
- Fathom: Aug admin auto-capture defaults; Sep default summary language (7), admin consent message; Sep 14 acquired by Superhuman; Oct iOS in-person meetings.
- tl;dv: hosted MCP server (OAuth, Claude/ChatGPT connector directories, Pro+, read-only), launch date unverified.
- Jamie (Oct 1): Aug 16 calendar auto-record with cancellable countdown + stop after silence; Sep 30 Agentic Workflows; Oct 1 RBAC + audit log.
- Krisp: meeting assistant nothing since Feb; Voice Translation (call center) added Valencian, Cantonese.
- Notion AI Meeting Notes: Jul 31 meeting note triggers Custom Agents; nothing in 3.7/3.8.
- Char/Hyprnote → Anarlog (renamed May 3, GPL→MIT, github.com/fastrepl/anarlog, 1.4.31 Oct 13): Jul 15 local read-only MCP + CLI, resume/retranscribe incomplete recordings; Jul 22 delete with undo; Aug 1 Apple Speech on-device + Apple Intelligence local text model, local REST API + webhooks, remote MCP Pro, language detected from chosen languages; Sep 3–4 on-device speaker separation + own-voice voiceprint, system audio follows call's output device, Pro/Team/Enterprise plans; Sep 16 mixed-language keeps every requested language; Sep 20 dictation; Oct 11 "use main language for summaries", suggested prompts in meeting.
- Meetily v0.4.1 Sep 12: Parakeet download recovery, segmentation fixes, Bluetooth mic recovery, summary coverage; Pro $10/user/mo with diarization + MCP (date unverified).
- Superwhisper 3.0.0 Oct 15: Jul 29 Cohere Transcribe; Aug 19 S1-mini on-device LM; Aug 26 local Whisper free; Oct 15 Meetings tab, live speaker ID, local via Cohere Transcribe + Tiny Aya summaries.
- New: Google AI Edge Foresight (Oct 6/8) offline Mac app on Gemma 4 + EmbeddingGemma 2, mic + system audio, expands shorthand into notes, local KB; Wispr Flow Notetaker (Aug 5 Mac) bot-free, briefs, MCP export, English only (unverified).

Trends: (1) no live translation in notes apps; multilingual effort → transcription + summary language (Granola, MacWhisper, Anarlog, Fathom). (2) on-device ASR + diarization accelerating (Qwen3-ASR, Nemotron, Apple Speech/Intelligence, Cohere, Gemma 4). (3) system audio without Screen Recording (MacWhisper taps, Anarlog follows output device); bot-free standard. (4) MCP + post-meeting agents (Anarlog, tl;dv, Wispr, Meetily Pro, Fireflies; Notion, Jamie). (5) calendar auto start/stop (Jamie, MacWhisper, Fathom, Anarlog). (6) dictation + meetings merging. (7) recovery (Anarlog resume, MacWhisper low-disk safe stop, Meetily download recovery); recently-deleted only Granola (Dec 2025) + Summit 1.12, Anarlog undo. (8) pricing pressure: free local tiers, consolidation.

## Competitors — live translation, Jul → mid-Oct 2026 (agent research 2026-10-15)

Apple: macOS 27 / iOS 27 shipped 14 Sep (27.0.1 28 Sep). Live Translation still Messages, FaceTime captions, Phone; AirPods needs iPhone; on-device. Phone/FaceTime/AirPods 9 languages, Messages ~16; NO Ukrainian in Live Translation or Live Captions. Translate app / Translation framework iOS 27 21→30 languages, Ukrainian yes. New: AVKit generated subtitles (English audio → English subtitles on-device, translate existing English subtitles) (WWDC26 s256). Speech: CaptureInputSequenceProvider; no new SpeechTranscriber locales. Arbitrary Mac system audio: no. Replace Otie: no.
Google (cloud): Gemini 3.5 Live Translate 9 Jun (Translate app headphones, 70+ languages); API gemini-3.5-live-translate-preview lists Ukrainian, returns source + translated transcripts (docs 16 Sep). Meet GA 5 languages, 70-language private preview. Gemini Live translation mode rollout ~1 Sep (unverified). Phone-first, no Mac audio.
Zoom Voice Translator wider 22–24 Jul: EN, ZH, ES, FR, JA; Arabic Q4; paid; no Ukrainian.
Teams Interpreter GA Teams Rooms Android Aug–Sep; 9 languages; voice simulation; no Ukrainian.
DeepL Voice 15 Sep: Windows + Mac app detects Zoom/Teams/Meet, overlays captions; voice-to-voice 30+ languages, keeps voice in 14; cloud; Ukrainian yes; replaces Otie for calls, not YouTube (unverified).
Krisp Voice Translation API self-serve ~29 Jul, 61 languages (unverified), call centres.
Timekettle W4 Plus 4 Sep (YouTube/Netflix subtitle mode), LiveTalk earbuds 12 Oct $129; Ukrainian unconfirmed.
Interprefy 20 Aug speaker labels + Media Hub. Palabra, Wordly, Felo: nothing dated.
New Mac apps: **Subtitles** (github.com/daformat/subtitles, created 13 Aug, v1.15 6 Oct): on-device Parakeet via FluidAudio, 16 languages incl. Ukrainian, per-app capture, speaks translation while ducking original, two-way mic mode, paid — closest Otie clone, could replace it. StreamVox (12 Jul) cloud, 61 input languages, from $8.99/mo. Wakaru (11 Aug) Apple frameworks, no Ukrainian ASR.
Open source: umutcetinkaya/live-translator (Python, 42 stars) no release since v0.1.0 (20 May); 22 commits 28 Jul: Claude provider with prompt caching; realtime Gemini → gemini-3.5-live-translate-preview; incremental translation with sliding context window; spoken translation ducking original; system-audio playback removed. LiveCaptions-Translator minor PRs. Dormant: whisper_streaming/SimulStreaming, Kyutai Hibiki-Zero (Feb), Meta Seamless.
NVIDIA / FluidAudio: Nemotron 3.5 ASR Streaming (4 Jun) 40 locales incl. uk-UA, per-utterance language tag, 80–1120 ms chunks; FluidAudio ANE same day. **Parakeet Ultra** (24 Sep, FluidAudio v0.17.3) drop-in for Parakeet v3, FLEURS WER 14.8 → 11.7 % same speed. Canary-1b-v2 speech translation on ANE (2 Aug) EN ↔ 24 European languages.
Code-switching ASR (cloud): AssemblyAI Universal-3.6 Pro Realtime (Sep) 32 languages, no Ukrainian; Deepgram Flux Multilingual (29 Apr) 10 languages no Ukrainian; Speechmatics Melia (17 Jun) 55+ batch only; Gladia Solaria → OVHcloud; ElevenLabs Scribe v2 Realtime 90+; Mistral Voxtral Realtime Arabic (8 Oct) open weights code-switching.
Implications: threat = Mac-native clones (Subtitles); Apple not yet (no system audio, no Ukrainian); gap Otie fills = Ukrainian code-switching streaming (no vendor covers it) — benchmark + advertise; cheap win Parakeet Ultra (note: Otie pins FluidAudio 0.15.6 exactly; Ultra in 0.17.3 → deliberate upgrade + call test); test Nemotron 3.5 streaming; port from upstream (logic only): Gemini Live Translate realtime mode, Claude provider, sliding context window, spoken translation with ducking; copy per-app capture exclusion (Subtitles), speaker labels + export (Interprefy); concede meetings to Zoom/Teams/Meet/DeepL, position on lessons, YouTube, webinars: offline, private, Ukrainian on a Mac.

## Ключові посилання (зі звітів агентів)

- Summit: https://summitnotes.app/docs/release-notes · https://apps.apple.com/us/app/summit-ai-notes/id6754717420 ·
  https://summitnotes.app/security/architecture · https://summitnotes.app/docs/general/local-models ·
  https://www.producthunt.com/products/summit-ai-notes · https://github.com/SummitNotes/website
- Granola: https://www.granola.ai/updates/granola-now-supports-32-languages ·
  https://www.granola.ai/blog/some-ideas-take-a-few-fridays · https://docs.granola.ai/api-reference/changelog
- MacWhisper: https://macwhisper-site.vercel.app/appcast.xml
- Otter: https://otter.ai/blog/otter-ai-introduces-live-assist-the-first-live-coaching-agent-for-every-call
- Fathom: https://help.fathom.video/en/articles/6220097
- tl;dv MCP: https://github.com/tldv-public/tldv-mcp-server
- Anarlog (ex-Hyprnote): https://github.com/fastrepl/anarlog
- Meetily: https://github.com/Zackriya-Solutions/meetily/releases
- Superwhisper: https://superwhisper.com/changelog
- Google Foresight: https://techcrunch.com/2026/10/08/google-releases-a-new-local-first-granola-competitor/
- Wispr Flow Notetaker: https://wisprflow.ai/post/wispr-flow-notetaker
- Apple: https://www.apple.com/macos/feature-availability/ · https://developer.apple.com/videos/play/wwdc2026/256
- Gemini Live Translate API: https://ai.google.dev/gemini-api/docs/live-api/live-translate
- DeepL Voice: https://www.deepl.com/ar/press-release/deepl-voice-now-preserves-your-voice-in-real-time-multilingual-conversations
- Subtitles (Mac): https://github.com/daformat/subtitles
- Nemotron 3.5 ASR: https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b ·
  Parakeet Ultra (FluidAudio v0.17.3): https://github.com/FluidInference/FluidAudio/releases/tag/v0.17.3
- upstream live-translator: https://github.com/umutcetinkaya/live-translator/commits/main
