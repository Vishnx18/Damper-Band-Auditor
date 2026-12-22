"""Independent dimensional complex solves, bounded search and crossing refinement."""
import json, subprocess
import numpy as np
import scipy
from scipy.optimize import minimize_scalar, brentq

def reference(s,d,end):
    m,M=5,100
    w0=20*np.pi
    t=d['tune']*w0
    k=M*w0**2
    def motion(speed,p):
        w=np.asarray(speed)*np.pi/30
        h=m*(t*t+2j*d['damping']*t*w)
        a=k*p-M*w*w+.03j*M*w0*w+h
        matrix=np.stack([a,-h,-h,h-m*w*w],axis=-1).reshape(w.shape+(2,2))
        x=np.linalg.solve(matrix,np.array([s['forceN'],0.]))
        return 1000*np.maximum(abs(x[...,0])/s['primaryMM'],abs(x[...,1]-x[...,0])/s['strokeMM'])
    lo,hi=1-s['spread'],1+s['spread']
    def point(v):
        y=max(motion(v,lo),motion(v,hi))
        if not end and hi>lo:
            r=minimize_scalar(lambda p:-motion(v,p),bounds=(lo,hi),method='bounded',options={'xatol':1e-12})
            assert r.success
            y=max(y,-r.fun)
        return y
    grid=np.linspace(540,660,2401)
    # For both outputs 1/use² is quadratic in stiffness. Interpolate using
    # three direct solves, then refine each bracket using fresh scalar solves.
    f,g=motion(grid,lo),motion(grid,hi)
    y=np.maximum(f,g)
    if not end and hi>lo:
        l,h,z=f**-2,g**-2,motion(grid,1)**-2
        mid=np.clip((l-h)/(2*(l+h-2*z)),-1,1)
        y=np.maximum(y,motion(grid,1+s['spread']*mid))
    peaks=[point(540),point(660)]
    for i in np.where((y[1:-1]>y[:-2])&(y[1:-1]>=y[2:]))[0]+1:
        opt=minimize_scalar(lambda v:-point(v),bounds=(grid[i-1],grid[i+1]),method='bounded')
        assert opt.success
        peaks.append(-opt.fun)
    edges=[brentq(lambda v:point(v)-1,grid[i],grid[i+1]) for i in np.where(np.diff(y>1))[0]]
    if y[0]>1:edges.insert(0,540.)
    if y[-1]>1:edges.append(660.)
    return max(peaks),edges

js=json.loads(subprocess.check_output(['node','src/cli.js']))
errors=[];crossings=[];winners=[]
for mode in ['full','ends']:
    scores=[]
    for row in js['rows']:
        peak,bounds=reference(js['inputs'],row,mode=='ends')
        scores.append(peak)
        errors.append(abs(peak-row[mode]['peak']['use']))
        actual=np.array(row[mode]['bands']).flatten()
        assert len(actual)==len(bounds)
        crossings.extend(abs(actual-bounds))
    winners.append(int(np.argmin(scores)))
assert winners==[js['optimal'],js['baseline']]
assert max(errors)<1e-7 and max(crossings)<1e-5
print(json.dumps(dict(numpy=np.__version__,scipy=scipy.__version__,checks=len(errors),max_use_error=max(errors),
    edges=len(crossings),max_edge_error_rpm=max(crossings),winners=winners),indent=2))
