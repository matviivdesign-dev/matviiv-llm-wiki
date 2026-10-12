# raspberry.luruke.com — як зроблено (розбір бандла, 2026-10-13)

Контекст: Богдан у сесії wiki 2026-10-13 попросив «досліди будь ласк як зроблена ось ця 3d і що нам потрібно зробити у
module щоб добитись створення такого 3д https://raspberry.luruke.com/». Claude скачав сторінку, бандл
`/assets/index-DQDjxRl6.js` (802 790 байт), `assets/manifest.json` і `raspberry.glb`, розгорнув код і прочитав шейдери.
Автор демо — Luigi De Rosa (luruke), Interactive Director в Active Theory; анонс — пост в X від 2026-10-11 15:37 UTC:
«live demo at https://raspberry.luruke.com @threejs #webgl» з відео 1080×1920, 14,8 с. Опису технології автор не публікував;
усе нижче — з коду.

## Стек

- three.js r186 (той самий, що в module.build), WebGL2, без WebGPU. Vite-бандл. lil-gui для панелі налаштувань.
- Завантажувачі: GLTFLoader + DRACOLoader (wasm `/assets/draco/`), KTX2Loader (basis transcoder wasm), RGBELoader для HDR.
- Усі матеріали — власні `ShaderMaterial` (`RaspberrySkin`, `RaspberryStyles`, `RaspberryFuzz`). `MeshPhysicalMaterial`
  і світла three.js (`DirectionalLight` тощо) у сцені не використовуються. Тіньових карт немає.

## Ассети (розміри з сервера, байти)

| Файл | Що це | Розмір |
|---|---|---|
| raspberry.glb | три меші, Draco; glTF-Transform v4.5.1 | 1 616 004 |
| albedo.ktx2 | колір | 3 080 014 |
| normal_os.ktx2 | нормаль у просторі моделі | 11 378 584 |
| ao_rough_thick.ktx2 | R ao, G roughness, B thickness | 5 009 649 |
| detail_normal.ktx2 | дрібна нормаль для пор, tiling, 0,26 см | 1 113 885 |
| transfer_sh0…sh8.ktx2 | 9 текстур SH-перенесення світла | ≈1 177 507 кожна (≈10,6 МБ разом) |
| raspberry_fuzz.bin | 97 784 ворсинки × 4 точки | 3 618 008 |
| hdri/<name>_1k.hdr | 8 HDRI з Poly Haven (studio_small_08, brown_photostudio_02, venice_sunset, forest_slope, neon_photostudio, shanghai_bund, kiara_1_dawn, sunflowers) | ≈1,5 МБ кожна, за потреби |

Разом для старту ≈ 37 МБ (без HDRI).

Меші в GLB:
- `Raspberry_LOD0` — 123 757 вершин, 229 946 трикутників; атрибути POSITION, NORMAL, TEXCOORD_0, COLOR_0, `_CENTER`,
  `_DRUPELET`.
- `Raspberry_LOD1` — 51 012 вершин, 91 886 трикутників, ті самі атрибути.
- `Raspberry_Styles_Mesh` (сухі «нитки»-стовпчики) — 17 472 вершини, 33 696 трикутників.
- Матеріалів і текстур у GLB немає — усе призначається в коді.
- `_CENTER` — центр друпелета (ягідки-«мішечка»), до якого належить вершина; `COLOR_0` — маска: R free, G depth,
  B random, A dome.

manifest.json (дослівно, скорочено):

```json
{
  "units": "1 unit = 1 cm (the berry is ~2.3 units tall)",
  "axes": "glTF, +Y up. Everything below (normal map, custom attributes, SH, fuzz) is in this model space.",
  "textures": {
    "albedo": {"file": "albedo.ktx2", "srgb": true},
    "normal_os": {"file": "normal_os.ktx2", "note": "model-space normal, n = rgb * 2 - 1"},
    "ao_rough_thick": {"file": "ao_rough_thick.ktx2", "channels": "R ao, G roughness, B thickness"},
    "detail_normal": {"file": "detail_normal.ktx2", "tile_cm": 0.2608695652173913}
  },
  "transfer": {
    "files": ["transfer_sh0.ktx2", "...", "transfer_sh8.ktx2"],
    "scales": [0.1754, 0.1613, 0.1564, 0.1575, 0.0568, 0.0558, 0.0674, 0.0568, 0.0607],
    "decode": "v = texel * 2 - 1; T = sign(v) * v * v * scale[i]",
    "sh_order": ["Y00", "Y1-1 (y)", "Y10 (z)", "Y11 (x)", "Y2-2 (xy)", "Y2-1 (yz)", "Y20 (3z^2-1)", "Y21 (xz)", "Y22 (x^2-y^2)"]
  },
  "fuzz": {
    "file": "raspberry_fuzz.bin", "count": 97784, "points_per_strand": 4,
    "bbox_min": [-1.12, -0.06, -1.03], "bbox_max": [1.10, 2.31, 1.05], "radius_unit": 0.001,
    "buffers": {"position_u16": {"shape": [97784, 4, 3]}, "normal_i8": {"shape": [97784, 3]},
                "meta_u8": {"shape": [97784, 4]}, "drupelet_u16": {"shape": [97784]}, "uv_u16": {"shape": [97784, 2]}},
    "meta_u8": ["root_radius", "kind (0 velvet, 255 woolly)", "flank", "random"]
  }
}
```

## Освітлення

- Три «софтбокси» key / fill / rim: параметри azimuth, elevation, intensity, color, size (кутовий розмір), stretch
  (витягнутий стрип). Малюються власним шейдером у кубічну карту (прямокутна пляма з м'яким краєм і трохи гарячішим
  центром, «like a real soft box»), далі PMREM → `envMap` для відблисків.
- Ті самі три світла + ambient (колір, інтенсивність, градієнт по висоті) проєктуються у 9 коефіцієнтів сферичних
  гармонік (`uSH[9]`, по RGB — 27 чисел) для дифузного світла. Є режим `followCamera` — світло крутиться за камерою.
- Замість софтбоксів можна HDRI: файл інтегрується в SH на сітці 128×64 (`Cf`), крутиться (`hdriRotation`),
  розмивається фоном (`hdriBlur`).
- Усередині ягоди — маленька «лампа» (`lights.inner`: color, intensity, height, wall), яка просвічує стінки.

## Шейдер шкіри (RaspberrySkin) — коментарі автора дослівно

- «Baked radiance transfer: shadowing, bounce light and scattering through the flesh were path traced for 24 light
  directions and stored as SH transfer coefficients per texel (9 textures, or the first 4 = bands 0-1).» Режими якості:
  `Transfer SH9 (9 tex)`, `Transfer SH4 (4 tex)`, `Analytic (0 tex)` (albedo × SH-irradiance з кольоровим AO).
- «The baked transfer is view independent and band limited, so on its own the berry reads as soft but opaque. Every
  drupelet is really a small sac of juice: treat each one as a turbid bead (centre + local radius come from the mesh)
  and add what a bead does with light, with Beer-Lambert colour.» Три доданки: (a) світло, що входить з освітленого боку
  й світиться за термінатором (`beadGlow`); (b) «looking through a sac at whatever is behind it (lights, backdrop)» —
  заломлення в envMap (`seeThrough`); (c) «the seed, a pale blur inside» — перетин променя зі сферою-насінням (`seed`).
  Колір м'якоті `transColor` і «clarity (cm)» `transDepth` задають коефіцієнт поглинання.
- Пори: tiling detail normal, triplanar у просторі моделі (`detailStrength`, `detailScale`).
- Відблиск: «pre-filtered studio environment», Karis split-sum env BRDF, specular occlusion (Lagarde), horizon fade,
  «the berry itself is in the way of anything reflected from behind it», «pores do not mirror the lights».
- «velvet from the hairs that are too fine to draw» — sheen за Френелем, помножений на локальне світло з transfer.
- Задні грані: «Looking into a crevice you can end up behind another drupelet's shell … That is deep inside the fruit:
  dark.»

## Ворсинки (RaspberryFuzz)

- «One instance = one hair: 4 control points expanded into a camera-facing ribbon.» Одна `InstancedBufferGeometry`
  на 8 вершин і 18 індексів, 97 784 інстанси; позиції u16 нормовані в bbox, нормалі i8, uv кореня u16.
- «never thinner than ~1 px on screen: widen and fade instead (no shimmer)» — мінімальна ширина в пікселях і альфа.
  `alphaToCoverage` з MSAA; без MSAA — прозорість.
- Світло на вершину: ambient + три софтбокси з wrap, «light scattering forward through the fibre (the frosted halo
  when back lit)» (`backlight`), «red light leaking out of the skin right under the hair» з transfer_sh0 (`skinBounce`).
- `density` 0…1 задає `instanceCount`.

## Стовпчики (RaspberryStyles)

Окремий меш; колір — рампа «pale base -> golden -> dark dried stigma (same stops as the Cycles material)»; світло
з SH з обгортанням, оклюзія від ягоди, Френель з envMap.

## Пост-обробка (власна, без pmndrs/postprocessing)

- Сцена в HalfFloat render target з depth texture; MSAA 4x (або FXAA, або нічого).
- DoF: half-res prefilter → bokeh 24 taps → fill; `focusOffset`, `focusRange`, `bokehScale`; фокус — на відстань до
  цілі камери.
- Bloom: 6 рівнів down/up, threshold + knee, radius.
- Composite: exposure, tone mapping (Neutral / AgX / ACES Filmic / Reinhard / Linear), vignette, grain (анімований).
- Пресети якості: Ultra (pixelRatio 2, MSAA 4x, SH9, anisotropy 16), High (1.5, MSAA 4x), Medium (1.5, FXAA, bloom
  low), Mobile.
- LOD0/LOD1 перемикається вручну (`model.lod`).

## Камера й «reel»

- Власний контролер камери (не OrbitControls): інерція, автообертання, `setFit` під співвідношення сторін, `lightTurn`.
  FOV 20° (довгий об'єктив), позиція (1.57, 3.4, 8.98).
- Пресети вигляду: Studio, Dark, Halo, Backlit, White, Clean white, Graphite, Spotlight, Lantern, Rim light, Strip
  light, Twin strips, Candy… — кожен міняє світла, середовище, шкіру, ворс і пост.
- «Reel» — хореографія камери по пресетах у тактах (`beats`, `distance`, `elevation`, `yaw`, `roll`, `bokeh`, `spin`,
  easing) з записом відео; формати Window / 9:16 тощо. Є GPU-таймер і профілювання.

## Що лишилося за кадром (не в бандлі)

Скульпт ягоди, UV, запікання albedo / normal / AO / roughness / thickness, трасування SH-перенесення для 24 напрямків
світла, генерація кривих ворсу з їхніми метаданими, рампа стовпчиків — усе зроблено офлайн (у коментарях — Cycles,
тобто Blender) власними скриптами й експортовано через glTF-Transform. Цього коду на сайті немає.
