from pathlib import Path
import json,re
R=Path('/data/project/flat-noir-kit/part1')
text='''После смерти Путина цены не обязаны взлететь за одну ночь. Но неопределённость может повлиять на твои деньги ещё до того, как станет понятно, кто действительно управляет страной.
Люди покупают валюту, компании откладывают сделки, банки оценивают риски. Курс может резко колебаться. Это не неизбежный обвал. Многое зависит от того, насколько спокойно пройдёт передача власти.
При этом метро может работать по расписанию, магазины открыться как обычно, а начальник спросить, почему ты опоздал. Страна не выключается вместе с одним человеком.
Но возникает другая проблема. Слухов много, а проверенной информации мало. Пересланное сообщение может выглядеть убедительнее официального заявления, особенно когда никто не объясняет, что происходит. Поэтому первые часы покажут не только устойчивость власти, но и то, насколько люди ей доверяют.
Однако есть вопрос важнее курса и цен. Если человек, при котором началась полномасштабная война, уходит — почему сама война может продолжиться?'''
starts=[.025,.36,.64,1.15,1.5,1.54,2.22,2.83,3,3.32,3.57,3.81,5.02,5.3,5.82,6,6.37,6.76,7.02,7.19,7.47,7.57,7.99,8.47,8.67,9.38,10.07,10.58,10.87,11.49,11.98,12.75,13.4,13.84,14.12,14.85,15.37,15.68,15.91,16.31,17.01,17.53,17.69,18.29,18.63,19.12,19.48,19.64,20.05,20.52,21.01,21.3,22.03,22.47,22.66,22.94,23.21,23.56,24,24.05,24.87,25.61,26.18,26.26,26.82,26.99,27.53,27.9,28.31,28.5,29.02,29.4,29.45,30.25,30.57,30.74,31.11,31.75,31.95,32.52,32.98,33.59,33.92,34.33,34.46,35.02,35.82,36.24,37.04,37.68,37.99,38.53,39.53,40.49,41.23,41.84,42.06,42.46,42.57,43.25,43.44,44.22,44.85,45.35,45.53,45.99,46.16,46.53,47.15,47.4,47.65,47.74,47.9,48.65,48.99,49.14,49.77,50.28,50.39,50.66,51.24,51.55,51.75,51.91,52.25,52.72,52.91,53.34,53.96,54.94,55.22,55.8,55.83,56.18,56.57,56.93,57.19,57.965]
words=text.split();assert len(words)+1==len(starts),(len(words),len(starts))
ws=[{'word':w,'start':starts[i],'end':starts[i+1]} for i,w in enumerate(words)]
chunks=[];buf=[]
for i,w in enumerate(words):
 buf.append(i)
 nextlong=i+1<len(words) and sum(len(words[j]) for j in buf)+len(words[i+1])>30
 if len(buf)>=4 or (len(buf)>=2 and (re.search('[.,?]$',w) or nextlong)):chunks.append(buf);buf=[]
if buf:
 if len(buf)==1:
  if len(chunks[-1])<4:chunks[-1]+=buf
  else:
   last=chunks.pop();chunks.extend([last[:-1],last[-1:]+buf])
 else:chunks.append(buf)
cs=[{'indices':c,'text':' '.join(words[i] for i in c),'start':ws[c[0]]['start'],'end':ws[c[-1]]['end']} for c in chunks]
json.dump({'status':'PROVISIONAL_REVIEW_REQUIRED','method':'Known-script syllabic duration estimates with waveform low-energy nudging; no speech recognition or forced alignment. Requires listening review.','words':ws,'chunks':cs},open(R/'timing/words.json','w'),ensure_ascii=False,indent=2)
(R/'timing/transcript.ru.txt').write_text(text)
def ts(x):return f'{int(x//3600):02}:{int(x//60)%60:02}:{int(x)%60:02},{int(x%1*1000):03}'
(R/'timing/part1.ru.srt').write_text('\n'.join(f'{i+1}\n{ts(c["start"])} --> {ts(c["end"])}\n{c["text"]}\n' for i,c in enumerate(cs)))
print('Restored',len(ws),'word timings;',len(cs),'chunks')
