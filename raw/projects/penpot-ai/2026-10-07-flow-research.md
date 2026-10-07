# penpot-ai — дослідження: open source для нодового редактора картинок (2026-10-07)

Звіт субагента (веб-дослідження) на запит Богдана «дослідити, чи є якісь open source речі, які ми
могли би перевикористати для свого пенпоту» — для Flow-файлів (ноди як у Weavy / Figma Weave).
Текст звіту — дослівно, англійською. Ціни й версії — на 2026-10-07.

---

# Node-based image generation for the Penpot plugin: research report (2026-10-07)

**How I got the numbers.** Versions and dependency requirements come from the npm registry. Stars and licences come from the GitHub API. Gzip sizes are my own measurement: each library bundled with esbuild, minified, with React left out. The "can it be called from a browser" column comes from my own preflight requests (sent from the origin `https://example.com`) on 2026-10-07.

## 1. Node-editor libraries

| Library | Licence | Latest version | Stars / activity | React 18 support | Gzip size | Custom node look | Typed ports | Minimap, zoom, pan | Undo | Paid parts |
|---|---|---|---|---|---|---|---|---|---|---|
| **@xyflow/react** (React Flow 12) | MIT | 12.12.0, 2026-09-24 | 38.6k, pushed today | Requires `react >=17`. OK | ~60 KB | Nodes are ordinary React components with any styling. Only `base.css` is required ([theming](https://reactflow.dev/learn/customization/theming)) | No built-in types. You validate links with `isValidConnection` | MiniMap, Controls and Background built in | **No**. Undo/redo is a paid Pro example | Pro subscription from $169/mo pays for examples and templates. The library itself stays MIT ([pro](https://reactflow.dev/pro), [examples](https://reactflow.dev/examples)) |
| **Rete.js v2** | MIT | rete 2.0.6 (2025-06); react plugin 2.1.2 (2026-07) | 12.3k, active | react-plugin accepts React 16.8–19, **but also requires styled-components 5 or 6** | ~24 KB plus styled-components | Custom React components per node | Socket classes | Minimap plugin; zoom/pan via area plugin | **Yes**: rete-history-plugin | None mentioned ([docs](https://retejs.org/docs/)) |
| **LiteGraph.js** (original) | MIT | 0.7.18, 2024-01 | 8.2k, last push 2024-08 | No React (draws on a 2D canvas) | ~121 KB | Nodes are painted on the canvas, so React components can't be used inside nodes | Typed slots | Zoom/pan yes; minimap no (unverified) | No (unverified) | None ([repo](https://github.com/jagenjo/litegraph.js)) |
| **ComfyUI's LiteGraph fork** | Folder still carries an MIT LICENSE, but the surrounding repo is **GPL-3.0** | npm `@comfyorg/litegraph` 0.17.2, 2025-08 (frozen) | Archived. Merged into ComfyUI_frontend on 2025-08-05 | Same as above | Same as above | Same as above | Same as above | Same as above | Same as above | Changes made after the merge are risky to copy ([archived repo](https://github.com/Comfy-Org/litegraph.js), [new location](https://github.com/Comfy-Org/ComfyUI_frontend/tree/main/src/lib/litegraph)) |
| **Drawflow** | MIT | 0.0.60, 2024-09 | 6.1k, stale | Plain JS; nodes are HTML strings | ~9 KB | Your own HTML, not React | No | Zoom yes; no minimap | No | None ([repo](https://github.com/jerosoler/Drawflow)) |
| **Flume** | MIT | 1.2.0, 2025-11 | 1.6k | Requires exactly `react ^18.2.0`. OK | ~34 KB | Uses Flume's own look; you can only theme colours and controls (unverified) | Yes (port types) | No minimap (unverified) | No (unverified) | None ([repo](https://github.com/chrisjpatty/flume)) |
| **react-diagrams** | MIT | 7.0.4, 2024-02 | 9.4k, last push 2025-04 | Lists React as a normal dependency (^18.2) plus emotion, so a second copy of React can end up in the bundle | ~73 KB | Factory classes plus React widgets | Rules in the port model | Zoom/pan; no minimap | No | None ([repo](https://github.com/projectstorm/react-diagrams)) |
| **AntV X6** v3 | MIT | 3.1.8, 2026-08 | 6.7k | `x6-react-shape` requires `react >=18` | ~173 KB (everything exported) | React nodes via `x6-react-shape` | Port groups | Minimap built in | **History (undo) built in** | None; docs are mostly Chinese ([repo](https://github.com/antvis/X6)) |

BaklavaJS (Vue) and Reaflow (diagram layout, ~800 KB gzip) are out.

## 2. Open-source node apps: how they run graphs

| Project | Licence | Frontend | How it runs a graph | Can we copy code? |
|---|---|---|---|---|
| **ComfyUI** (136k stars, v0.39.0) and its Vue frontend | GPL-3.0 | Vue, LiteGraph | Python. Topological order (`TopologicalSort` / `ExecutionList`) ([graph.py](https://github.com/Comfy-Org/ComfyUI/blob/master/comfy_execution/graph.py)). Results are cached by each node's inputs plus `IS_CHANGED` / `fingerprint_inputs`. Unchanged nodes are skipped and reported in an `execution_cached` message. `partial_execution_targets` in POST `/prompt` runs only selected outputs ([server.py](https://github.com/Comfy-Org/ComfyUI/blob/master/server.py)). Progress over WebSocket: `executing`, `progress`, `executed`, `execution_success` ([messages](https://docs.comfy.org/development/comfyui-server/comms_messages)) | **No**, ideas only |
| **InvokeAI** (28.4k, v6.14.2) | Apache-2.0 | React **19** + @xyflow/react 12 ([package.json](https://github.com/invoke-ai/InvokeAI/blob/main/invokeai/frontend/webv2/package.json)) | Python `GraphExecutionState`. Cache key is a hash of the node's JSON without its id ([cache](https://github.com/invoke-ai/InvokeAI/blob/main/invokeai/app/services/invocation_cache/invocation_cache_memory.py)). Events: `invocation_started`, `invocation_progress`, `invocation_complete` ([events](https://github.com/invoke-ai/InvokeAI/blob/main/invokeai/app/services/events/events_common.py)) | Yes, but its UI needs React 19 |
| **chaiNNer** (6.1k) | GPL-3.0 | React 18 + reactflow 11 | Topological order with an `OutputCache` ([process.py](https://github.com/chaiNNer-org/chaiNNer/blob/main/backend/src/process.py)). Routes `/run/individual` and `/clear-cache/individual` run or reset a single node ([server.py](https://github.com/chaiNNer-org/chaiNNer/blob/main/backend/src/server.py)) | **No** |
| **Nodetool** (554) | AGPL-3.0 | React 19 + @xyflow/react | (not studied) | **No** |
| **Rivet** (Ironclad, 4.7k) | MIT | React 18, its own canvas (no React Flow dependency found) | TypeScript `GraphProcessor`, runs in the browser. A node starts as soon as all its inputs are ready, nodes run in parallel via a queue, and `partialOutput` events stream results. `runToNodeIds` runs only up to chosen nodes; `runFromNodeId` plus `preloadNodeData` reuses earlier results ([GraphProcessor.ts](https://github.com/Ironclad/rivet/blob/main/packages/core/src/model/GraphProcessor.ts)). Published as `@ironclad/rivet-core` 1.25.0 | **Yes** |
| **Langflow** (155k) | MIT | React 19 + @xyflow/react | "Run component" runs one block without its upstream blocks. "Freeze" keeps that block's and all upstream outputs ([docs](https://docs.langflow.org/concepts-components)) | Yes (logic) |
| **Flowise** | Apache-2.0, plus a commercial `enterprise/` folder | React 18 + reactflow 11 | Built for LLM agents, not images | **Archived** ([README](https://github.com/FlowiseAI/Flowise)) |
| **Vibe-Workflow** ("open Weavy", 613) | MIT | Plain JSX + reactflow 11, accepts React ≥18 ([package](https://github.com/SamurAIGPT/Vibe-Workflow/blob/main/packages/workflow-builder/package.json)) | Runs on the paid MuAPI backend; the client polls `/api/workflow/run/{id}/status` | UI yes; nothing worth porting for execution |
| **OpenCanvas** (42) | MIT | Electron + React 19 + @xyflow/react; you bring your own API keys ([repo](https://github.com/opencanvasai/OpenCanvas)) | (not studied) | Yes, but immature |

## 3. Image-generation backends

| Backend | How you authenticate | Price now | Callable straight from the browser? | How simple | Output rights |
|---|---|---|---|---|---|
| **ComfyUI** (local) | None | Your own GPU | Cross-origin calls blocked by default; needs the `--enable-cors-header [ORIGIN]` flag ([cli_args](https://github.com/Comfy-Org/ComfyUI/blob/master/comfy/cli_args.py)) or a bridge | Several steps: POST `/prompt` with the workflow JSON and `client_id` → WebSocket `/ws` → GET `/history/{id}` → GET `/view` ([routes](https://docs.comfy.org/development/comfyui-server/comms_routes)) | Depends on the licence of the model files |
| **fal.ai** | `Authorization: Key …` | Nano Banana 2 $0.08, Nano Banana Pro $0.15, FLUX schnell $0.003 per megapixel, Kling v3 Pro $0.14 per second ([pricing](https://fal.ai/pricing)) | The API allows it, but fal says the key "cannot live in browser code". Use `@fal-ai/server-proxy` ([client docs](https://fal.ai/docs/model-apis/client)) | One call to `fal.run` returns an image URL ([API](https://fal.ai/models/fal-ai/flux/schnell/api)) | Per model; schnell is "personal and commercial use" |
| **Replicate** | Bearer token | flux-schnell $3 per 1,000; flux-dev $0.025; FLUX 1.1 Pro $0.04 ([pricing](https://replicate.com/pricing)) | **No**, no CORS headers returned, so a bridge is needed | One call with `Prefer: wait` (unverified) | Per model |
| **OpenAI** | Bearer token | gpt-image-2 at 1024²: $0.006 low / $0.053 medium / $0.211 high. gpt-image-1-mini $0.005–0.036. The newest gpt-image-2.5 models are priced per token ($30 per million output tokens) ([guide](https://developers.openai.com/api/docs/guides/image-generation)) | Yes (allows any origin), but the key is exposed | One call, base64 result. Organisation verification may be required | Customer owns the output ([agreement](https://openai.com/policies/services-agreement/)) |
| **Gemini** ("Nano Banana") | `x-goog-api-key` | Nano Banana 2 (`gemini-3.1-flash-image`) $0.067 at 1K; Nano Banana 2.1 $0.0336 at 1K; Nano Banana Pro $0.134. No free tier for images ([pricing](https://ai.google.dev/gemini-api/docs/pricing)) | Yes, but key exposure is a real risk ([€54k billing incident](https://discuss.ai.google.dev/t/unexpected-54k-billing-spike-in-13-hours-firebase-browser-key-without-api-restrictions-used-for-gemini-requests/140262)) | One call (inline image: unverified) | Google "won't claim ownership". For users in the EU/EEA, Switzerland or UK only paid services are allowed ([terms](https://ai.google.dev/gemini-api/terms)) |
| **BFL FLUX** | `x-key` | FLUX.2 pro from $0.03, klein from $0.014, max from $0.07; FLUX 1.1 pro $0.04 ([pricing](https://docs.bfl.ai/quick_start/pricing)) | **No**: my preflight from a foreign origin got no permission header. The result URLs have no CORS and expire after 10 minutes ([docs](https://docs.bfl.ai/quick_start/generating_images)) | Two steps: submit, then poll `polling_url` | Commercial use is allowed. BFL keeps the right to use your inputs and outputs ([terms](https://bfl.ai/legal/developer-terms-of-service)) |

## 4. Figma Weave / Weavy node model

Source: the [help centre](https://help.weavy.ai/en/collections/15247921-nodes-and-models-documentations).

**Node types**
- **Text** ([text tools](https://help.weavy.ai/en/articles/12268282-text-tools)): Prompt, with `@` variables (each variable adds a new input on the node, [variables](https://help.weavy.ai/en/articles/14047674-prompt-variables)); Prompt Concatenator, Prompt Enhancer; Run Any LLM; Image Describer, Video Describer.
- **Data values** ([datatypes](https://help.weavy.ai/en/articles/12268346-datatypes)): Number, Text, Toggle, List Selector, Seed, Array.
- **Helpers** ([overview](https://help.weavy.ai/en/articles/12268300-helpers-overview)): Import, Export, Preview; Import Model (a model URL from fal, Replicate or CivitAI); Import LoRA, Import Multiple LoRAs; Router (one input fans out to many nodes); Output (turns the flow into a tool); Compare (slider or toggle between two images, [compare](https://help.weavy.ai/en/articles/14046860-compare-node)).
- **Editing** ([editing tools](https://help.weavy.ai/en/articles/12268186-editing-tools)): Rotate/Flip, Color Palette, Color Correction, Levels; Compositor, Trim; Painter (outputs an image and a mask); Crop, Resize, Blur, Invert, Channels; Extract Video Frame, Video to GIF.
- **Matte** ([matte tools](https://help.weavy.ai/en/articles/12414117-matte-tools)): Mask Extractor, Mask by Text, Matte Grow/Shrink, Merge Alpha, Video Matte, Video Mask by Text.
- **Iterators** ([iterators](https://help.weavy.ai/en/articles/12343281-iterators)): Text (can be filled from a CSV), Image, Video. Each item runs as a separate generation.
- **Also**: Gen Effect, Gaussian Splat, Timeline Editor, and a Figma node that ties layers in a Figma frame to Weave inputs and pushes results back to Figma ([figma node](https://help.weavy.ai/en/articles/16440592-figma-node)).
- **Model nodes** are grouped as: image, video, edit image, generate from image, generate from video, enhance image, enhance video, lip sync, 3D, vector.

**How a run works**
- Generative nodes have their own **Run** button and cost credits. Non-generative nodes are free ([nodes](https://help.weavy.ai/en/articles/12292386-understanding-nodes)).
- "Run all model nodes" at once comes from a third-party write-up only ([wireflow](https://www.wireflow.ai/blog/weavy-workflows)) (unverified).
- Port colours show the data type: green image, purple text, red video, lime mask, blue array/3D.

**How outputs are shown**
- Every generation stays inside its node, viewable as one result, all results, or one iterator batch.
- **Unpack** splits the results into separate nodes; **Create Iterator** feeds them into a new batch ([delights #2](https://help.weavy.ai/en/articles/14878372-new-figma-weave-delights-2)).
- The gallery's "Show info" displays the prompt, parameters and seed ([gallery](https://help.weavy.ai/en/articles/12292408-media-gallery)).

**App mode ("Tools", formerly "Design Apps")**
- Adding an Output node unlocks a Tool tab ([tools](https://help.weavy.ai/en/articles/12267755-tools)).
- The tool's form fields are generated from nodes that have no inputs. Locking a node hides its field.
- Tools are versioned and shareable. They can be published to the Figma Community, and image or vector tools run inside Figma Design.

## Recommendation

- **Editor library: @xyflow/react 12.** It is MIT, accepts React ≥17, is the most actively maintained, and nodes are plain React components, so we draw them in our own design. Typed ports are just a colour on the handle plus an `isValidConnection` check. Undo isn't included, so we build our own command stack (the Pro example is paid). Rete is second choice if we want undo and a dataflow engine built in, but it pulls in styled-components.
- **Backend for the first version: fal.ai through a tiny Node bridge** using `@fal-ai/server-proxy`. One key covers FLUX, Nano Banana, editing and video models, each run is one call returning a URL, and it fits a product we may sell. For a zero-server prototype, OpenAI or Gemini can be called straight from the browser, but only with the user's own key (fine for private use, not for a sold product).
- **Execution logic to port: Rivet's `GraphProcessor` (MIT, TypeScript, runs in the browser).** It already covers run-up-to-a-node, run-from-a-node reusing earlier results, streamed partial results and parallel runs. Add InvokeAI's cache key (hash of the node's JSON without its id, Apache-2.0). Take ComfyUI's ideas only, not its GPL code: skip unchanged nodes, tell the UI which nodes were cached, run only selected outputs.
- **First nodes to build, mirroring Weave:** Prompt with variables, Import Image, a generic Image Model node built from fal's model schemas, Preview/Output, Compare, Crop/Resize. After that: Iterator, Router, Painter producing a mask, background removal and upscale, then video.
