# module.build — import quality: bands, missing landing, clicks (2026-12-14)

Context: Bogdan tried the agent's site_import (Mac 1.2.62) and wrote: «при перенесені пояляютсья ось такі артефакти … досліди будь ласка якість перенесення», «а тут агент не переніс всю сторінку», «клікаю але дальше не проклікуюся по шарах», and that panning shows black squares where the imported layout was («це ми вже раніше фіксили, але так і не вилікувано»).

Found and fixed (local, ~/module.build-next-homekind, not shipped):
- Landing came half empty: Swarm hides 21 of 23 blocks below the first screen until its pointers draw them; import drops see-through boxes. The hidden window now asks for less motion (CDP prefers-reduced-motion), landing reads 832 layers vs ~280. Commit ff44e379.
- Dark bands round soft shadows past 100 %: my engine speed-up 09ffe85a (2026-11-29) left old shadows on the filter surface; it is cleared whole again (engine 1bec0ee22881). shadow-zoom 5x: 315-368 ms vs 280-286 live. Same commit.
- Clicks: the landing's empty pointer canvas came as a full-screen clear picture on top; empty shots dropped. Commit cf17377e.
- Black squares when panning: not reproduced on the stand (new import, and after deleting the board). Open.
- The browser-tab import (point 2 of the plan) not changed: a loaded page doesn't reveal on a late reduced-motion switch.
