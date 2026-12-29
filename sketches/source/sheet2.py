from PIL import Image
import glob
fs=sorted(glob.glob('/home/claude/sk/o/*side*.png')); H=sorted(glob.glob('/home/claude/sk/o/*hero*.png'))
im=Image.new('RGB',(6*310,360+3*160),'#777')
bg={'stickers':('#6C5CE0','#241E45'),'zine':('#1B3FA8','#101A3F'),'cutpaper':('#BFE3EE','#20265C')}
for i,f in enumerate(fs):
    k=f.split('/')[-1].split('_')[0]; a=Image.open(f).convert('RGBA'); a=a.resize((a.width//2,a.height//2)); b=Image.new('RGB',(300,355),bg[k]['night' in f]); b.paste(a,(0,0),a); im.paste(b,(i*310,0))
for i,f in enumerate(H):
    a=Image.open(f).convert('RGBA'); a=a.resize((a.width*150//a.height,150)); b=Image.new('RGB',a.size,'#E8D8F8' if 'day' in f else '#2A2158'); b.paste(a,(0,0),a); im.paste(b,((i%2)*930,360+i//2*160))
im.save('/tmp/art.png')
