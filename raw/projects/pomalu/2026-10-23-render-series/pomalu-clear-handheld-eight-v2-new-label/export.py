from pathlib import Path
import json, shutil, subprocess, re, zipfile, html
root=Path(__file__).resolve().parent
data=json.loads((root/'prompts.json').read_text())
(root/'originals').mkdir(exist_ok=True)
(root/'1080x1350').mkdir(exist_ok=True)
manifest=[]
cards=[]
for s in data['images']:
    name=s['id']+'.png'
    orig=root/'originals'/name
    out=root/'1080x1350'/name
    shutil.copy2(s['source'],orig)
    info=subprocess.check_output(['sips','-g','pixelWidth','-g','pixelHeight',str(orig)],text=True)
    w=int(re.search(r'pixelWidth: (\d+)',info)[1]); h=int(re.search(r'pixelHeight: (\d+)',info)[1])
    k=min(w//4,h//5)
    subprocess.run(['sips','-c',str(k*5),str(k*4),str(orig),'--out',str(out)],check=True,stdout=subprocess.DEVNULL)
    subprocess.run(['sips','-z','1350','1080',str(out)],check=True,stdout=subprocess.DEVNULL)
    check=subprocess.check_output(['sips','-g','pixelWidth','-g','pixelHeight',str(out)],text=True)
    assert 'pixelWidth: 1080' in check and 'pixelHeight: 1350' in check
    manifest.append({'id':s['id'],'title':s['title'],'original_size':[w,h],'export_size':[1080,1350],'original':'originals/'+name,'export':'1080x1350/'+name,'actual_composition':s['title'],'visual_observation':s['scene'],'status':'visual-review-candidate','limits':'Raster visual review only; exact cylindrical projection and physical master kerning not numerically verified. Cropped areas cannot be assessed. Not user-approved.'})
    cards.append('<article><a href="1080x1350/'+name+'"><img src="1080x1350/'+name+'" alt="'+html.escape(s['title'])+'"></a><p>'+html.escape(s['title'])+'</p><a href="originals/'+name+'">Оригінал</a> · <a download href="1080x1350/'+name+'">1080×1350 PNG</a></article>')
(root/'manifest.json').write_text(json.dumps({'method':'ImageGen','images':manifest},ensure_ascii=False,indent=2))
page='''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>pomalu — світла пляшка в руках</title><style>*{box-sizing:border-box}body{margin:0;padding:32px;background:#071023;color:#f4f6fb;font:16px system-ui}h1{font-size:28px}header{margin-bottom:30px}a{color:#85d7ff}main{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}article{background:#101b30;border-radius:8px;overflow:hidden;padding-bottom:16px}img{display:block;width:100%;height:auto}article p,article>a:not(:first-child){margin-left:12px}p{line-height:1.6}footer{margin-top:32px;color:#a8b6ce}@media(max-width:900px){main{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:500px){main{grid-template-columns:1fr}}</style><header><h1>pomalu · світла пляшка в руках 700 ML</h1><p>Нова етикетка · 8 сонячних кадрів · 1080×1350 · Slightly sparkling / Ready to drink</p><a href="pomalu-clear-handheld-eight-v2.zip" download>Завантажити всю серію ZIP</a></header><main>'''+''.join(cards)+'''</main><footer>Створено через ImageGen. Оригінали, промпти й нотатки перевірки збережено. Експорти 1080×1350 адаптовано з нативних генерацій без розтягування.</footer></html>'''
(root/'index.html').write_text(page)
with zipfile.ZipFile(root/'pomalu-clear-handheld-eight-v2.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in root.rglob('*'):
        if p.is_file() and p.suffix!='.zip':
            z.write(p,p.relative_to(root))
print(json.dumps({'count':len(manifest),'gallery':str(root/'index.html'),'archive':str(root/'pomalu-clear-handheld-eight-v2.zip'),'dimensions':'all 1080x1350'},ensure_ascii=False))

