"""Records the video narration for one language into assets/. Run: python3 template/narrate.py theory-of-change en path/to/kokoro-multi-lang-v1_0
Needs: pip install numpy soundfile onnxruntime phonemizer-fork espeakng-loader, plus ffmpeg and node.
Voice model (not included, about 380 MB): kokoro-multi-lang-v1_0, from the sherpa-onnx tts-models release on GitHub."""
import sys,json,os,subprocess,numpy as np,soundfile as sf
kit,lang=sys.argv[1:3]; d=os.path.abspath(sys.argv[3])+'/'
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kits',kit))
import re,onnxruntime as ort,espeakng_loader
from phonemizer.backend import EspeakBackend
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
B=EspeakBackend('en-gb' if lang=='en' else 'hi',preserve_punctuation=True,with_stress=True)
o=ort.SessionOptions(); o.intra_op_num_threads=2
S=ort.InferenceSession(d+'model.onnx',o); 
TK={l.rstrip('\n').rsplit(' ',1)[0]:int(l.rsplit(' ',1)[1]) for l in open(d+'tokens.txt')}
VO=np.fromfile(d+'voices.bin','float32').reshape(-1,510,256)
FIX={'NGO':'N G O','Titli':'Titly','Aadhaar':'Aadhar','Asha':'Aasha'} # how to say names and short forms; the captions keep the spelling in content.cjs
def ph(s):
    for a,b in FIX.items(): s=s.replace(a,b)
    s=s.replace('।','.').replace('“','').replace('”','').replace('’',"'")
    return B.phonemize([s],strip=True)[0]
V={'en':{'a':21,'b':26},'hi':{'a':31,'b':33}}[lang]
SP=.95 if lang=='en' else 1.04
L={'v':json.loads(subprocess.check_output(['node','-p',f"JSON.stringify(require('./content.cjs').{lang}.video.scenes)"]))}
def say(s,v):
    p=ph(s); miss=set(c for c in p if c not in TK)
    if miss: print('MISSING',miss,p,flush=True)
    k=[TK[c] for c in p if c in TK]
    x=S.run(None,{S.get_inputs()[0].name:np.array([[0,*k,0]],'int64'),S.get_inputs()[1].name:VO[V[v]][len(k)][None],S.get_inputs()[2].name:np.array([SP],'float32')})[0].ravel()
    nz=np.where(abs(x)>.008)[0]; x=x[max(0,nz[0]-1200):nz[-1]+2400]
    return x*(.85/abs(x).max()),24000
def make(kind,items,gap):
    out=[];times=[];pos=0
    for v,s,extra in items:
        x,sr=say(s,v); times.append([round(pos/sr,2),round((pos+len(x))/sr,2)])
        x=np.concatenate([x,np.zeros(int(sr*(gap+extra)),'float32')]); out.append(x); pos+=len(x)
    y=np.concatenate(out); w=f'assets/{lang}-{kind}.wav'; sf.write(w,y,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-17:TP=-1.5','-ar','24000','-ac','1','-b:a','40k',w[:-3]+'mp3'],check=True)
    os.remove(w); json.dump({'t':times,'d':round(pos/sr,2)},open(w[:-3]+'json','w')); print(lang,kind,pos/sr,flush=True)
make('v',[('a',s,.5 if i==len(sc)-1 else 0) for sc in L['v'] for i,s in enumerate(sc)],.35)
