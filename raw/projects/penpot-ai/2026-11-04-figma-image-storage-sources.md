# Figma image storage — official-source review, 2026-11-04

User: «як фігма працює з зображеннями. як вони їх зберігають?»
Research only. No Figma file/account access, app code, production change or benchmark.

## Verified public facts, checked live

1. https://help.figma.com/hc/en-us/articles/31825370509591-Governance-for-Figma
The EKM section identifies AWS S3 as backend storage for file checkpoints and uploaded images/videos.
This confirms object storage. It does not reveal the entire bucket topology, number of physical replicas,
or universal availability of Enterprise customer-managed keys.

2. https://developers.figma.com/docs/plugins/api/Image/
Image has a content-derived unique hash; getImageByHash accesses the corresponding resource.
Image bytes download separately from document data. This is the public data model, not proof of global backend deduplication.

3. https://developers.figma.com/docs/plugins/api/Paint/
ImagePaint carries imageHash, scaleMode, crop transform, rotation and filters.
Multiple paints can reference one image resource while using different view parameters.
Ordinary crop/scale properties therefore need not create new uploaded bitmap content; AI/pixel edits are a different operation.

4. https://help.figma.com/hc/en-us/articles/360052988373-Image-loading-and-performance
Figma stores high/low resolution variants. High resolution is described as larger than512x512.
It downloads high-quality images in the current viewport and low-quality versions outside it.
Before exporting, high-resolution versions needed for that export are downloaded, which can add latency.
The article does not specify a complete256/512/1024/2048 pyramid, exact encoder formats or qualities.

5. https://help.figma.com/hc/en-us/articles/360040028034-Add-images-and-videos-to-designs
Imported oversized assets are proportionally reduced so the longest dimension is at most4096px;
some metadata may be lost. Thus high-resolution stored/export source is not a promise of preserving original upload resolution.
Browser import supports JPG,PNG,HEIC,WebP,GIF,TIFF(Safari); do not generalize narrower plugin API format list to the whole app.

## Evidence boundary and inference

Content hashes and references support logical reuse. They do not establish one global physical copy across all files/teams/regions,
exact hash algorithm, backup/retention policy, lossless preservation of all original upload bytes or default WebP/AVIF conversion.
No current public primary-source confirmation of those details was found in this bounded search.
Older SOC3 reports found in search also identify S3/CloudFront, but current Help Center is sufficient for the S3 claim;
no dated SOC3 network architecture presented as a live audit.

For module: the existing proposal for separate stored media, reference-based reuse and viewport derivatives follows these documented principles.
Keep immutable originals for export if that is our product choice; copying Figma's4096 import policy is not automatically appropriate.
Proposed256/512/1024/2048 variants remain our hypothesis, not a claimed exact Figma implementation.
No change to module's deduplication plan or data yet; previous04.11 file census remains the measured local evidence.
