#!/usr/bin/env python3
"""Offline Flat Noir Grain renderer. Caption timing is provisional; listening review required."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import numpy as np,json,math,functools,subprocess,argparse,time
R=Path(__file__).resolve().parent;K=R.parent;W,H,FPS,N=1080,1920,30,1746
P=json.load(open(R/'assets/manifest.json'))['palette'];T=json.load(open(R/'timing/words.json'));WORDS=T['words'];CHUNKS=T['chunks']
@functools.lru_cache(maxsize=100)
def font(n,weight='ExtraBold'):
 f=ImageFont.truetype(str(K/'fonts/Rubik/Rubik[wght].ttf'),n);f.set_variation_by_name(weight);return f
@functools.lru_cache(maxsize=100)
def sprite(n):
 p=R/f'assets/png/{n}.png'
 if not p.exists():p=K/f'sprites/{n}.png'
 a=Image.open(p).convert('RGBA');return a.crop(a.getbbox())
@functools.lru_cache(maxsize=180)
def sized(n,w,h):return sprite(n).resize((max(1,w),max(1,h)),Image.Resampling.LANCZOS)
def layer(im,n,x,y,w=None,h=None,z=1,angle=0,alpha=1):
 a=sprite(n)
 if w is None:w=h*a.width/a.height
 else:h=w*a.height/a.width
 w=round(w*z/2)*2;h=round(h*z/2)*2;a=sized(n,w,h)
 if alpha<1:
  a=a.copy();a.putalpha(a.getchannel('A').point(lambda q:int(q*max(0,alpha))))
 if angle:a=a.rotate(angle,resample=Image.Resampling.BICUBIC,expand=True)
 im.alpha_composite(a,(round(x-a.width/2),round(y-a.height/2)))
def text(im,s,x,y,size=64,c='cream',anchor='lt',weight='ExtraBold',shadow=True):
 d=ImageDraw.Draw(im);f=font(size,weight)
 if shadow:d.text((x-3,y+4),s,font=f,fill=P['ink'],anchor=anchor,stroke_width=1)
 d.text((x,y),s,font=f,fill=P[c],anchor=anchor)
def rr(im,box,c,r=12):ImageDraw.Draw(im).rounded_rectangle(box,r,fill=P[c])
def ease(q):q=max(0,min(1,q));return q*q*(3-2*q)
y,x=np.mgrid[:H,:W];g=np.exp(-(((x-490)/680)**2+((y-840)/930)**2)*1.45)
b=np.array(tuple(bytes.fromhex(P['night'][1:])),float);l=np.array(tuple(bytes.fromhex(P['wallLight'][1:])),float)
BG=Image.fromarray(np.uint8(b[None,None,:]+g[:,:,None]*(l-b)[None,None,:])).convert('RGBA')
d=ImageDraw.Draw(BG);d.polygon([(0,0),(360,0),(0,1410)],fill=(*bytes.fromhex(P['wallDeep'][1:]),110));d.polygon([(1080,0),(858,0),(1080,1540)],fill=(*bytes.fromhex(P['night'][1:]),100));d.polygon([(0,1300),(1080,1225),(1080,1920),(0,1920)],fill=(*bytes.fromhex(P['shadow'][1:]),80))
BEATS=[(0,'vacancy',0,['ПОСЛЕ ПУТИНА']),(1.15,'prices',0,['ЦЕНЫ НЕ ОБЯЗАНЫ','ВЗЛЕТЕТЬ ЗА НОЧЬ']),(3.57,'uncertainty',0,['НЕОПРЕДЕЛЁННОСТЬ','КАСАЕТСЯ ТЕБЯ']),(8.47,'authority',0,['КТО УПРАВЛЯЕТ?']),(10.58,'currency',0,['СПРОС НА ВАЛЮТУ']),(11.98,'business',0,['СДЕЛКИ НА ПАУЗЕ']),(13.84,'bank',0,['БАНКИ СЧИТАЮТ РИСКИ']),(15.37,'volatility',0,['КУРС МОЖЕТ КОЛЕБАТЬСЯ']),(17.01,'notcollapse',0,['НЕ НЕИЗБЕЖНЫЙ ОБВАЛ']),(18.63,'transfer',0,['ВАЖНО, КАК ПЕРЕЙДЁТ','ВЛАСТЬ']),(22.47,'metro',1,['ОБЫЧНОЕ УТРО']),(24.87,'shop',1,['МАГАЗИНЫ ОТКРЫТЫ']),(26.82,'office',1,['«ПОЧЕМУ ОПОЗДАЛ?»']),(29.02,'city',1,['СТРАНА НЕ ВЫКЛЮЧАЕТСЯ']),(31.75,'problem',2,['ДРУГАЯ ПРОБЛЕМА']),(33.59,'rumors',2,['СЛУХОВ МНОГО.','ПРОВЕРЕННОГО — МАЛО']),(36.24,'forward',2,['«МНЕ ПЕРЕСЛАЛИ…»']),(39.53,'official',2,['ЧТО КАЖЕТСЯ УБЕДИТЕЛЬНЕЕ?']),(41.23,'silence',2,['НЕТ ОБЪЯСНЕНИЙ']),(44.22,'trust',2,['ПЕРВЫЕ ЧАСЫ —','ПРОВЕРКА ДОВЕРИЯ']),(49.77,'bigger',3,['ЕСТЬ ВОПРОС ВАЖНЕЕ']),(51.91,'war',3,['ОДИН ЧЕЛОВЕК УХОДИТ…']),(55.83,'ending',3,['ПОЧЕМУ ВОЙНА','МОЖЕТ ПРОДОЛЖИТЬСЯ?'])]
CHAPTERS=['ДЕНЬГИ','ПОВСЕДНЕВНОСТЬ','ИНФОРМАЦИЯ И ДОВЕРИЕ','ВОЙНА']
SCENES=[{'start':a,'id':b,'chapter':c,'title':d,'end':BEATS[i+1][0] if i+1<len(BEATS) else 58.2} for i,(a,b,c,d) in enumerate(BEATS)]
json.dump({'status':T['status'],'scenes':SCENES,'safeZone':{'top':220,'bottom':400,'left':96,'right':200}},open(R/'timing/edit-decision-list.json','w'),ensure_ascii=False,indent=2)
def hero(im,x=270,y=980,h=610,t=0,exp='scared'):
 layer(im,'character-front-'+exp,x,y+2*math.sin(t*1.6),h=h,z=1+.009*math.sin(t*1.6))
def artwork(t,s):
 im=BG.copy();sid=s['id'];e=t-s['start'];q=e/max(.1,s['end']-s['start']);z=1+.045*q
 if sid=='vacancy':
  layer(im,'chair',498,938,w=625,z=z);text(im,'?',493,771,130,anchor='mm');text(im,'ГИПОТЕТИЧЕСКИЙ СЦЕНАРИЙ',96,483,21,'glassGlow',weight='Medium',shadow=False)
 elif sid=='prices':
  layer(im,'price',505,823,w=640,z=1+.025*q,angle=-3+q*2);layer(im,'wallet',494,1124,w=364,z=1+.025*q)
 elif sid=='uncertainty':
  hero(im,292,980,620,t);layer(im,'wallet',645,1042,w=340,angle=-3);layer(im,'ruble',640,755,w=324,angle=3-2*q,z=1+.035*q);text(im,'?',709,592,98,anchor='mm')
 elif sid=='authority':
  layer(im,'chair',490,950,w=565,z=z);layer(im,'question',488,756,w=230,z=1+.025*q)
 elif sid=='currency':
  hero(im,258,1005,580,t);layer(im,'currency',603,844,w=435,angle=-5,z=z);layer(im,'ruble',612,1087,w=370,angle=4)
 elif sid=='business':layer(im,'contract',519,908,h=637,z=z,angle=-2)
 elif sid=='bank':
  layer(im,'bank',487,889,w=662,z=z);text(im,'РИСК ≠ ПРИГОВОР',487,1210,27,anchor='mt',weight='Medium')
 elif sid in ['volatility','notcollapse']:
  layer(im,'chart',486,868,w=725)
  a=sprite('curve');a=a.resize((633,round(a.height*633/a.width)),Image.Resampling.LANCZOS);v=ease((e+(1.5 if sid=='notcollapse' else 0))/1.3);crop=a.crop((0,0,max(1,round(a.width*v)),a.height));im.alpha_composite(crop,(175,718))
  text(im,'СХЕМА КОЛЕБАНИЙ · НЕ ПРОГНОЗ',486,1212,21,'glassGlow','mt',weight='Medium',shadow=False)
  if sid=='notcollapse':rr(im,(247,1114,728,1176),'panel');text(im,'ЗАВИСИТ ОТ ПЕРЕДАЧИ ВЛАСТИ',488,1146,23,anchor='mm',weight='Bold')
 elif sid=='transfer':layer(im,'chair',617,956,h=584,z=z);layer(im,'mandate',304+20*q,916,h=525,z=1+.02*q,angle=-3+6*q)
 elif sid=='metro':layer(im,'metro',528+28*(1-ease(e/.48)),953,h=571,z=1+.025*q);layer(im,'metro-sign',218,631,w=180)
 elif sid=='shop':layer(im,'shop',498,923,w=705,z=z)
 elif sid=='office':hero(im,239,1016,542,t);layer(im,'desk',597,1028,w=478,z=1+.015*q);layer(im,'clock',625,665,w=172)
 elif sid=='city':layer(im,'city',489,921,w=783,z=1+.025*q);hero(im,481,1039,435,t,'neutral')
 elif sid=='problem':hero(im,270,1004,608,t);layer(im,'phone',648,894,h=610,angle=-3,z=1+.03*q);layer(im,'question',650,888,w=168)
 elif sid=='rumors':
  layer(im,'phone',504,912,h=664,z=1+.025*q);layer(im,'forward',490,832,w=342);layer(im,'forward',512,1000+8*(1-ease(e/.48)),w=342,alpha=ease(e/.48));text(im,'ИСТОЧНИК НЕ ПОДТВЕРЖДЁН',490,1250,22,anchor='mt',weight='Medium')
 elif sid=='forward':hero(im,261,1008,555,t);layer(im,'phone',645,926,h=634,angle=-2,z=1+.035*q);layer(im,'forward',637,867,w=343,angle=-2);layer(im,'question',695,1104,w=108,alpha=.8)
 elif sid=='official':layer(im,'forward',491,774,w=675,z=1+.02*q);layer(im,'official',491,1064,w=675)
 elif sid=='silence':layer(im,'podium',493,1032,w=560,z=z);layer(im,'question',492,702,w=202)
 elif sid=='trust':layer(im,'city',489,936,w=750,alpha=.52);hero(im,480,990,585,t);rr(im,(205,624,770,697),'panel');text(im,'ПЕРВЫЕ ЧАСЫ',487,660,38,anchor='mm')
 elif sid=='bigger':layer(im,'chair',487,949,w=585,z=1+.03*q);layer(im,'question',488,775,w=192)
 elif sid=='war':
  layer(im,'chair',266,916,h=400,alpha=1-.35*q);layer(im,'chain',655,920,w=385,z=1+.025*q)
  if t>54.75:layer(im,'tank',662,1190,w=298,alpha=ease((t-54.75)/.45))
 elif sid=='ending':layer(im,'chair',274,798,h=342,alpha=.55);layer(im,'tank',510+26*q,1071,w=688,z=1+.028*q)
 return im

def header(im,s):
 text(im,'ЧТО, ЕСЛИ?',96,239,27,weight='Bold',shadow=False);text(im,'СЦЕНАРИЙ / ЧАСТЬ 1',874,242,21,'glassGlow','rt',weight='Medium',shadow=False);rr(im,(96,296,137,301),'accent',2);text(im,f'0{s["chapter"]+1} / {CHAPTERS[s["chapter"]]}',154,288,23,'glassGlow',weight='Bold',shadow=False)
 size=67
 while any(font(size).getlength(line)>778 for line in s['title']):size-=1
 y=388 if len(s['title'])==1 else 368
 for i,line in enumerate(s['title']):text(im,line,96,y+i*(size+15),size)
 for k in range(4):rr(im,(104+k*198,1505,280+k*198,1510),'cream' if k==s['chapter'] else 'wall',2)
def caption_layout(c):
 ids=c['indices'];f=font(68);sp=f.getlength(' ');width=sum(f.getlength(WORDS[i]['word']) for i in ids)+sp*(len(ids)-1);lines=[ids]
 if width>736:
  options=[]
  for k in range(1,len(ids)):
   rows=[ids[:k],ids[k:]];ww=[sum(f.getlength(WORDS[i]['word']) for i in row)+sp*(len(row)-1) for row in rows];options.append((abs(ww[0]-ww[1])+max(0,max(ww)-736)*20,rows))
  lines=min(options,key=lambda x:x[0])[1]
 mx=max(sum(f.getlength(WORDS[i]['word']) for i in row)+sp*(len(row)-1) for row in lines)
 if mx>736:f=font(max(48,int(68*736/mx)));sp=f.getlength(' ')
 return f,sp,lines
@functools.lru_cache(maxsize=1000)
def caption_layer(active):
 im=Image.new('RGBA',(W,H));c=next(c for c in CHUNKS if active in c['indices']);f,sp,lines=caption_layout(c)
 rr(im,(96,1297,882,1458) if len(lines)==2 else (96,1332,882,1444),'panel',19);y=1360 if len(lines)==2 else 1411;d=ImageDraw.Draw(im)
 for row in lines:
  ww=sum(f.getlength(WORDS[i]['word']) for i in row)+sp*(len(row)-1);x=489-ww/2
  for i in row:
   word=WORDS[i]['word'];d.text((x-2,y+3),word,font=f,fill=P['ink'],stroke_width=2,anchor='ls');d.text((x,y),word,font=f,fill=P['accent'] if i==active else P['cream'],anchor='ls');x+=f.getlength(word)+sp
  y+=79
 return im

def frame(t,grain=False):
 s=next(s for s in reversed(SCENES) if t>=s['start']);im=artwork(t,s);header(im,s)
 active=next((i for i,w in enumerate(WORDS) if w['start']<=t<w['end']),None)
 if active is not None:im.alpha_composite(caption_layer(active))
 im=im.convert('RGB')
 if grain:
  a=np.asarray(im).astype(np.int16);rng=np.random.default_rng(int(t*15)+45);ns=rng.normal(0,2.4,(H//2,W//2)).astype(np.int8);ns=np.repeat(np.repeat(ns,2,0),2,1);im=Image.fromarray(np.uint8(np.clip(a+ns[:,:,None],0,255)))
 return im

def main():
 p=argparse.ArgumentParser();p.add_argument('--render',action='store_true');p.add_argument('--previews',action='store_true');args=p.parse_args()
 if args.previews:
  for s in SCENES:frame(s['start']+min(.7,(s['end']-s['start'])/2),True).save(R/f'previews/{s["id"]}.jpg',quality=93)
  frame(54.25,True).save(R/'previews/long-caption.jpg',quality=93)
 if args.render:
  cmd=['ffmpeg','-hide_banner','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',str(R/'voiceover-part1.mp3'),'-map','0:v:0','-map','1:a:0','-vf','noise=alls=3:allf=t+u','-af','loudnorm=I=-14:TP=-1:LRA=7','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-profile:v','high','-level','4.1','-threads','2','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-t','58.2','-metadata','title=После Путина — Часть 1','-metadata','comment=Hypothetical scenario. Caption/scene timing is provisional; listening review required.',str(R/'output/part1_review_1080x1920.mp4')]
  enc=subprocess.Popen(cmd,stdin=subprocess.PIPE);start=time.time()
  for n in range(N):
   enc.stdin.write(frame(n/FPS).tobytes())
   if n%150==0:print(f'FRAME {n}/{N}, {time.time()-start:.1f}s',flush=True)
  enc.stdin.close();rc=enc.wait();print('ENCODE_EXIT',rc,flush=True)
  if rc:raise SystemExit(rc)
if __name__=='__main__':main()
