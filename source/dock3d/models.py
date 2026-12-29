import bpy, bmesh, math, sys
from mathutils import Vector, Matrix
R=math.radians; C=bpy.context
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def lin(h):
    h=h.lstrip('#'); return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4))+(1,)
def mat(col,rough=.35,metal=0,trans=0,emit=0,coat=0,ior=1.5,bump=0,scale=60,sheen=0,rvar=.1,sss=0,aniso=0,weave=0,wscale=60,grain=0,gscale=40,crease=0,disp=0,cvar=.05,lines=0):
    """PBR material. rvar: worn and polished spots in the roughness map; cvar: slight colour change; bump: fine noise;
    weave: woven threads; grain: leather; crease: soft folds; lines: page edges or brushing across Z"""
    m=bpy.data.materials.new('m'); m.use_nodes=True; T=m.node_tree; n=T.nodes['Principled BSDF']; c=lin(col); L=T.links.new
    for k,v in {'Base Color':c,'Roughness':rough,'Metallic':metal,'Transmission Weight':trans,'IOR':ior,'Coat Weight':coat,'Coat Roughness':.04,'Emission Color':c,'Emission Strength':emit,'Sheen Weight':sheen,'Sheen Roughness':.4,'Subsurface Weight':sss,'Subsurface Scale':.12,'Anisotropic':aniso}.items(): n.inputs[k].default_value=v
    n.inputs['Subsurface Radius'].default_value=(1,.5,.35)
    tc=T.nodes.new('ShaderNodeTexCoord').outputs['Object']
    def noise(sc,det=3,co=None):
        x=T.nodes.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=sc; x.inputs['Detail'].default_value=det; L(co or tc,x.inputs['Vector']); return x.outputs[0]
    def rng(a,lo,hi,f0=.3,f1=.7):
        x=T.nodes.new('ShaderNodeMapRange'); x.inputs['From Min'].default_value=f0; x.inputs['From Max'].default_value=f1; x.inputs['To Min'].default_value=lo; x.inputs['To Max'].default_value=hi; L(a,x.inputs[0]); return x.outputs[0]
    if rvar: L(rng(noise(5,6),max(.0,rough-rvar*.6),min(1,rough+rvar)),n.inputs['Roughness'])
    if cvar and not trans and not emit:
        h=T.nodes.new('ShaderNodeHueSaturation'); h.inputs['Color'].default_value=c; L(rng(noise(3,5),1-cvar,1+cvar),h.inputs['Value']); L(h.outputs[0],n.inputs['Base Color'])
    last=None
    def bmp(a,st,dist):
        nonlocal last
        x=T.nodes.new('ShaderNodeBump'); x.inputs['Strength'].default_value=st; x.inputs['Distance'].default_value=dist; L(a,x.inputs['Height'])
        if last: L(last,x.inputs['Normal'])
        last=x.outputs[0]
    def wave(d,sc):
        x=T.nodes.new('ShaderNodeTexWave'); x.bands_direction=d; x.inputs['Scale'].default_value=sc; x.inputs['Distortion'].default_value=.3; L(tc,x.inputs['Vector']); return x.outputs[1]
    if crease: bmp(noise(1.7,2),crease,.25)
    if weave:
        a=T.nodes.new('ShaderNodeMath'); a.operation='MAXIMUM'; L(wave('X',wscale/6.28),a.inputs[0]); L(wave('Z',wscale/6.28),a.inputs[1]); bmp(a.outputs[0],weave,.02)
    if grain:
        v=T.nodes.new('ShaderNodeTexVoronoi'); v.feature='SMOOTH_F1'; v.inputs['Scale'].default_value=gscale; L(tc,v.inputs['Vector']); bmp(v.outputs[0],grain,.02)
    if lines: bmp(wave('Z',lines),.35,.01)
    if bump: bmp(noise(scale,4),bump,.03)
    if last: L(last,n.inputs['Normal'])
    if trans>.6: m['clear']=1   # light passes through clear glass
    return m
def add(me,m,loc=(0,0,0),rot=(0,0,0),smooth=True,bev=0,sub=0,seg=4):
    o=bpy.data.objects.new('o',me); C.collection.objects.link(o); o.location=loc; o.rotation_euler=[R(a) for a in rot]; me.materials.append(m); o.visible_shadow=not m.get('clear',0)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=R(35); b.harden_normals=False
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    if smooth and not sub: w=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def bm(f):
    b=bmesh.new(); f(b); me=bpy.data.meshes.new('x'); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); return me
def box(d,m,loc=(0,0,0),rot=(0,0,0),bev=.08,seg=5,taper=1):
    def f(b):
        bmesh.ops.create_cube(b,size=1)
        for v in b.verts:
            k=taper if v.co.z>0 else 1; v.co=Vector((v.co.x*d[0]*k,v.co.y*d[1]*k,v.co.z*d[2]))
    return add(bm(f),m,loc,rot,bev=bev,seg=seg)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),r2=None,n=64,bev=.03):
    return add(bm(lambda b:bmesh.ops.create_cone(b,cap_ends=True,segments=n,radius1=r,radius2=r if r2 is None else r2,depth=h)),m,loc,rot,bev=bev,seg=3)
def ball(r,m,loc=(0,0,0),s=(1,1,1)):
    o=add(bm(lambda b:bmesh.ops.create_uvsphere(b,u_segments=40,v_segments=24,radius=r)),m,loc); o.scale=s; return o
def torus(R_,r,m,loc=(0,0,0),rot=(0,0,0),s=(1,1,1)):
    def f(b):
        N,M=72,18; g=[[b.verts.new(((R_+r*math.cos(j*2*math.pi/M))*math.cos(i*2*math.pi/N),(R_+r*math.cos(j*2*math.pi/M))*math.sin(i*2*math.pi/N),r*math.sin(j*2*math.pi/M))) for j in range(M)] for i in range(N)]
        for i in range(N):
            for j in range(M): b.faces.new((g[i][j],g[(i+1)%N][j],g[(i+1)%N][(j+1)%M],g[i][(j+1)%M]))
    o=add(bm(f),m,loc,rot); o.scale=s; return o
def smoothp(P,a,b,k=7):
    """Catmull-Rom through points a..b of a profile"""
    Q=P[a:b+1]; out=list(P[:a])
    for i in range(len(Q)-1):
        p0,p1,p2,p3=Q[max(i-1,0)],Q[i],Q[i+1],Q[min(i+2,len(Q)-1)]
        for j in range(k):
            u=j/k; out.append(tuple(.5*(2*p1[d]+(p2[d]-p0[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u*u+(3*p1[d]-p0[d]-3*p2[d]+p3[d])*u**3) for d in(0,1)))
    return out+list(P[b:])
def lathe(P,m,loc=(0,0,0),rot=(0,0,0),n=96,sm=True,c=None):
    """P: list of (radius,height). Rounded by Catmull-Rom unless a point repeats"""
    if c: P=smoothp(P,*c)
    def f(b):
        rings=[]
        for r,z in P: rings.append([b.verts.new((max(r,.0005)*math.cos(i*2*math.pi/n),max(r,.0005)*math.sin(i*2*math.pi/n),z)) for i in range(n)])
        for a,c in zip(rings,rings[1:]):
            for i in range(n): b.faces.new((a[i],a[(i+1)%n],c[(i+1)%n],c[i]))
    return add(bm(f),m,loc,rot,smooth=sm,bev=.025,seg=3)
def curve(pts,m,r=.05,loc=(0,0,0),rot=(0,0,0),closed=False,bez=True):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.resolution_u=20; c.use_fill_caps=True
    s=c.splines.new('NURBS' if bez else 'POLY'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_cyclic_u=closed; s.use_endpoint_u=True; s.order_u=3
    o=bpy.data.objects.new('c',c); C.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=[R(a) for a in rot]; return o
def plate(pts,th,m,bev=.06,loc=(0,0,0),rot=(0,0,0)):
    """flat shape in XZ, thick along Y, with round edges"""
    c=bpy.data.curves.new('p','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(0,th/2-bev); c.bevel_depth=bev; c.bevel_resolution=6; c.offset=-bev*.5
    s=c.splines.new('POLY'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(q[0],q[1],0,1)
    s.use_cyclic_u=True
    for p in s.points: pass
    s.use_smooth=True
    o=bpy.data.objects.new('p',c); C.collection.objects.link(o); c.materials.append(m); o.rotation_euler=(R(90)+R(rot[0]),R(rot[1]),R(rot[2])); o.location=loc; return o
# metals use measured reflection colours
STEEL=lambda r=.24:mat('#cfd1d3',r,1,aniso=.55,bump=.02,scale=160,cvar=.03); CHROME=lambda:mat('#dcdfe2',.07,1,rvar=.05); GOLD=lambda:mat('#f3c566',.14,1,rvar=.08,cvar=.03); BRASS=lambda:mat('#d9a94e',.24,1,rvar=.16)
BLK=lambda r=.5:mat('#141518',r,bump=.12,scale=110); WHITE=lambda:mat('#f2f1ed',.32,coat=.3,sss=.1)
GLASS=lambda c='#ffffff',r=.0:mat(c,r,trans=1,ior=1.47,rvar=0)

def watch():
    s=mat('#2358c4',.58,sss=.12,bump=.05,scale=150); k=mat('#b9bec6',.27,1,bump=.03,scale=220)
    # band: closed oval strip with width along X
    def f(b):
        N=96; W=.46; g=[]
        for i in range(N):
            a=i*2*math.pi/N; x=math.cos(a); y=math.sin(a); e=lambda q,p:math.copysign(abs(q)**p,q)
            for t in(0,.12): g.append((e(x,.85)*(.92-t)+.0,e(y,.9)*(1.12-t)))
        v=[[b.verts.new((sx*W,p[0]-.72,p[1])) for sx in(-1,1)] for p in g]
        for i in range(N):
            a,c=v[2*i],v[(2*i+2)%(2*N)]; d,q=v[2*i+1],v[(2*i+3)%(2*N)]
            b.faces.new((a[0],a[1],c[1],c[0])); b.faces.new((d[0],q[0],q[1],d[1])); b.faces.new((a[0],c[0],q[0],d[0])); b.faces.new((a[1],d[1],q[1],c[1]))
    add(bm(f),s,(0,.55,0),bev=.03)
    rr=lambda w,h,r:[((w/2-r)*sx+r*math.cos(R(a)),(h/2-r)*sz+r*math.sin(R(a))) for sx,sz,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)) for a in range(a0,a0+91,10)]; plate(rr(1.36,1.56,.36),.36,k,.08,(0,.82,0)); plate(rr(1.18,1.38,.29),.1,mat('#030406',.03,coat=1,rvar=.03,cvar=0),.03,(0,.99,0))
    cyl(.1,.12,k,(.7,.82,.28),(0,90,0)); f0=1.066
    def arc(r,a0,a1,col,w): curve([(r*math.sin(R(a)),f0,r*math.cos(R(a))) for a in range(a0,a1+1,6)],mat(col,.4,emit=2.2),w)
    arc(.42,-140,100,'#f47b20',.045); w=mat('#ffffff',.4,emit=2)
    curve([(0,f0,0),(0,f0,.27)],w,.034,bez=False); curve([(0,f0,0),(.2,f0,-.1)],w,.034,bez=False); 
    for a in range(0,360,90): ball(.028,w,(.56*math.sin(R(a)),f0-.02,.6*math.cos(R(a))))
    return dict(yaw=180,tilt=(8,0,0),start=-32)
def serum():
    lathe([(0,-1),(.62,-1),(.7,-.92),(.7,.2),(.64,.36),(.42,.5),(.32,.56),(.32,.7),(0,.7)],GLASS('#ffdfe8',.03),c=(3,6)); lathe([(0,-.9),(.56,-.9),(.62,-.84),(.62,.2),(.56,.32),(.36,.44),(0,.44)],mat('#ef5f8e',.12,sss=.3,coat=1,rvar=0),c=(3,5)); cyl(.05,1.1,GLASS('#ffffff'),(0,0,.0))
    lathe([(0,.6),(.38,.6),(.38,.92),(0,.92)],GOLD()); lathe([(0,.9),(.23,.9),(.25,1.05),(.25,1.35),(.19,1.52),(.08,1.58),(0,1.585)],mat('#8f2c4e',.5,sss=.12,bump=.04,scale=90))
    lathe([(.705,-.62),(.712,-.62),(.712,.02),(.705,.02)],mat('#fff3ee',.55,bump=.1,scale=120)); 
    lathe([(.713,-.42),(.717,-.42),(.717,-.36),(.713,-.36)],GOLD()); return dict(start=0)
def tumbler():
    lathe([(0,-1.2),(.5,-1.2),(.54,-1.14),(.58,-.35),(.74,-.2),(.8,.95),(0,.95)],mat('#0c7473',.5,bump=.3,scale=190,rvar=.06)); lathe([(0,-1.24),(.49,-1.24),(.49,-1.14),(0,-1.14)],STEEL())
    lathe([(0,.93),(.83,.93),(.83,1.02),(0,1.02)],STEEL()); lathe([(0,1.0),(.8,1.0),(.8,1.12),(.7,1.16),(.68,1.1),(0,1.1)],mat('#d8f3f1',.06,trans=.75,rvar=0))
    curve([(.25,0,.9),(.3,0,1.5),(.34,0,2.0)],mat('#f06c10',.22,coat=.6,sss=.1),.085); 
    curve([(.76,0,.5),(1.12,0,.55),(1.22,0,.1),(1.1,0,-.35),(.62,0,-.38)],mat('#0c7473',.5,bump=.3,scale=190,rvar=.06),.12); return dict(start=-30)
def dumbbell():
    s=CHROME(); cyl(.17,1.5,mat('#c4c7ca',.3,1,weave=.9,wscale=170),rot=(0,90,0))
    for x in(-.5,-.25,0,.25,.5): torus(.17,.03,s,(x*.8,0,0),(0,90,0))
    r=mat('#c9301b',.46,bump=.16,scale=130,rvar=.14,coat=.12)
    for q in(-1,1):
        cyl(.72,.62,r,(q*1.02,0,0),(0,90,0),n=6,bev=.13); cyl(.44,.05,s,(q*1.34,0,0),(0,90,0)); cyl(.3,.06,BLK(),(q*1.355,0,0),(0,90,0)); cyl(.3,.1,s,(q*.7,0,0),(0,90,0))
    return dict(tilt=(0,-24,0),start=28)
def lamp():
    b=BRASS(); lathe([(0,-1.3),(.62,-1.3),(.62,-1.2),(.2,-1.12),(.07,-1.0),(0,-1.0)],b); 
    lathe([(0,-1.05),(.1,-1.05),(.36,-.8),(.44,-.5),(.34,-.18),(.1,-.02),(0,0)],mat('#0c5a56',.2,coat=1,cvar=.3,rvar=.05),c=(1,5)); cyl(.055,.6,b,(0,0,.1))
    lathe([(.98,.1),(1.0,.1),(.62,1.22),(.6,1.22),(.96,.12)],mat('#ffcf88',.9,emit=.5,weave=.9,wscale=150)); torus(.985,.03,b,(0,0,.1)); torus(.61,.025,b,(0,0,1.22)); ball(.2,mat('#fff1cf',.5,emit=9),(0,0,.5)); return {}
def bowl():
    lathe([(0,-.55),(1.15,-.55),(1.2,-.48),(.98,.32),(.92,.36),(.84,.3),(.78,.05),(0,.05)],mat('#e2600f',.24,coat=.9,cvar=.1,rvar=.06)); torus(1.17,.06,BLK(.7),(0,0,-.52))
    import random; random.seed(4); k=[mat(c,.82,bump=1,scale=14,cvar=.25) for c in('#8a5428','#a3682f','#6f4120')]
    for i in range(70):
        a=random.random()*6.28; r=.74*math.sqrt(random.random()); ball(.13,k[i%3],(r*math.cos(a),r*math.sin(a),.2+(1-r)*.26+random.random()*.06),(1,1,.75))
    w=mat('#f3e4c6',.55,sss=.2,bump=.25,scale=12,cvar=.12); cyl(.13,.8,w,(0,0,.78),(0,62,20))
    d=Matrix.Rotation(R(20),3,'Z')@(Matrix.Rotation(R(62),3,'Y')@Vector((0,0,1))); n=Matrix.Rotation(R(20),3,'Z')@(Matrix.Rotation(R(62),3,'Y')@Vector((1,0,0)))
    for s in(-1,1):
        for t in(-1,1): ball(.2,w,Vector((0,0,.78))+d*s*.46+n*t*.15)
    return dict(pitch=8)
def bottle():
    lathe([(0,-1.2),(.56,-1.2),(.64,-1.1),(.64,-.5),(.55,-.2),(.55,.1),(.62,.35),(.6,.5),(0,.5)],GLASS('#eef7ff',.02),c=(2,7)); lathe([(0,-1.12),(.5,-1.12),(.575,-1.03),(.575,-.5),(.49,-.2),(.49,.02),(0,.02)],mat('#fffaf0',.3,sss=.2),c=(2,5)); lathe([(0,.45),(.68,.45),(.68,.82),(.6,.9),(0,.9)],mat('#2f92dc',.38,sss=.12,bump=.04,scale=120))
    for i in range(28): a=i*2*math.pi/28; box((.035,.05,.28),mat('#3b8fca',.4),(.685*math.cos(a),.685*math.sin(a),.64),(0,0,math.degrees(a)+90),bev=.01,seg=2)
    lathe([(0,.88),(.46,.88),(.44,1.0),(.24,1.14),(.15,1.26),(.17,1.42),(.12,1.52),(0,1.55)],mat('#e9a457',.32,sss=.5,trans=.2,coat=.3),c=(1,7))
    for i,z in enumerate((-.95,-.75,-.55)): curve([(.648*math.sin(R(a)),-.648*math.cos(R(a)),z) for a in range(-22,8-i%2*8,5)],mat('#4aa3e0',.5),.018)
    ball(.17,mat('#ffb340',.5),(.12,-.57,-.02),(1,.3,1)); return dict(start=12)
def tent():
    g=mat('#3a8a34',.52,weave=.5,wscale=95,crease=.5,sheen=.35,cvar=.12); g2=mat('#ee7a12',.6,weave=.5,wscale=95,crease=.4); N=28; L=1.2
    prof=[(1.25*math.cos(R(180-a)),-.7+1.55*math.sin(R(a))**.8) for a in [i*180/N for i in range(N+1)]]
    def shell(k,y0,y1,m):
        def f(b):
            v=[[b.verts.new((x*k,y,-.7+(z+.7)*k)) for x,z in prof] for y in(y0,y1)]
            for i in range(N): b.faces.new((v[0][i],v[0][i+1],v[1][i+1],v[1][i]))
        o=add(bm(f),m); s=o.modifiers.new('t','SOLIDIFY'); s.thickness=.05; return o
    shell(1,-L,L,g); shell(.955,-L+.03,L-.02,g2)
    def back(b): b.faces.new([b.verts.new((x,L-.02,z)) for x,z in prof])
    add(bm(back),g,smooth=False)
    # front flaps, one tied open
    def flap(b,s):
        P=[(x*.98,z) for x,z in prof if (x*s>=-.01)]; P=sorted(P,key=lambda p:-p[1]); c=b.verts.new((0,-L+.01,prof[N//2][1]-.02)); e=b.verts.new((s*.62,-L-.04,-.7)); vs=[b.verts.new((x,-L+.01,z)) for x,z in P]
        for a,d in zip(vs,vs[1:]): b.faces.new((e,a,d))
    for s in(-1,1): o=add(bm(lambda b,s=s:flap(b,s)),g); o.modifiers.new('t','SOLIDIFY').thickness=.03
    box((2.5,2.4,.06),mat('#2f5f2c',.8),(0,0,-.73),bev=.02); p=STEEL()
    for y in(-L,L): curve([(x*1.02,y,-.7+(z+.7)*1.02) for x,z in prof],p,.035)
    box((.9,1.3,.12),mat('#2458ad',.85,weave=.8,wscale=60,sheen=.5),(0,-.35,-.62),bev=.05); return dict(start=-34,pitch=4)
def spray():
    b=mat('#1fa867',.1,trans=.55,ior=1.45,sss=.2,rvar=.05); lathe([(0,-1.25),(.56,-1.25),(.62,-1.15),(.62,-.25),(.5,.12),(.24,.38),(.22,.6),(0,.6)],b,c=(3,6)); w=mat('#f4f4f1',.36,sss=.12,bump=.05,scale=140); lathe([(0,.5),(.3,.5),(.3,.76),(0,.76)],w)
    lathe([(.625,-1.0),(.632,-1.0),(.632,-.35),(.625,-.35)],w); 
    plate([(-.42,.76),(.3,.76),(.34,.95),(.72,1.02),(.72,1.28),(-.1,1.34),(-.42,1.2)],.38,w,.08); cyl(.13,.16,mat('#f47b20',.35),(.8,0,1.15),(0,90,0)); curve([(.42,0,.98),(.55,0,.75),(.5,0,.5),(.62,0,.36)],mat('#f47b20',.35),.075); ball(.2,mat('#f47b20',.5),(0,-.6,-.67),(1,.25,1)); return dict(start=-22)
def suitcase():
    o=mat('#d9500f',.34,coat=.35,grain=.22,gscale=90,rvar=.12); box((1.5,.78,2.0),o,(0,0,0),bev=.2,seg=8)
    for x in(-.54,-.27,0,.27,.54):
        for y in(-1,1): box((.13,.07,1.62),o,(x,y*.4,0),bev=.03)
    box((1.53,.05,2.03),BLK(),(0,0,0),bev=.02); s=CHROME()
    for x in(-.32,.32): cyl(.045,.8,s,(x,.16,1.3))
    box((.82,.15,.14),BLK(),(0,.16,1.72),bev=.06); curve([(-.25,-.08,1.0),(-.22,-.08,1.16),(.22,-.08,1.16),(.25,-.08,1.0)],BLK(),.05)
    for x in(-.55,.55):
        for y in(-.24,.24): box((.15,.15,.12),BLK(),(x,y,-1.03),bev=.03); cyl(.12,.1,BLK(.6),(x,y,-1.14),(0,90,0))
    box((.3,.03,.13),s,(.0,-.45,.62),bev=.01); return dict(start=-32)
def notebook():
    c=mat('#1b479f',.46,grain=.45,gscale=85,rvar=.14); box((1.55,.07,2.1),c,(0,-.17,0),bev=.03); box((1.55,.07,2.1),c,(0,.17,0),bev=.03); box((.09,.4,2.1),c,(-.76,0,0),bev=.04); box((1.46,.28,2.0),mat('#f6eedb',.85,lines=0,bump=.1,scale=60),(.0,0,0),bev=.01)
    box((.1,.43,2.12),mat('#ee6c0c',.7,weave=.9,wscale=120,sheen=.3),(.52,0,0),bev=.02); box((.62,.02,.34),mat('#f4e6c8',.6),(-.12,-.21,.45),bev=.01)
    y=mat('#f7b82b',.35,coat=.5); P=(.98,-.42,-.1); cyl(.1,1.7,y,P,(0,12,0),n=6,bev=.01); d=Matrix.Rotation(R(12),3,'Y')@Vector((0,0,1)); p=Vector(P)
    cyl(.1,.26,mat('#eccfa0',.6),p-d*.98,(0,12,0),r2=.1,n=24,bev=0).scale=(1,1,1); 
    for o in [C.collection.objects[-1]]: bpy.data.objects.remove(o)
    cyl(.012,.3,mat('#eccfa0',.6),p-d*1.0,(0,12,0),r2=.1,n=24,bev=0); cyl(.004,.09,BLK(),p-d*1.12,(0,12,0),r2=.034,n=24,bev=0); cyl(.105,.14,STEEL(),p+d*.9,(0,12,0)); cyl(.1,.18,mat('#ec7f8e',.6),p+d*1.04,(0,12,0)); return dict(start=22)
def ring():
    g=GOLD(); torus(.88,.115,g,(0,0,-.35),(90,0,0),(1,1,1.25)); d=mat('#ffffff',0,trans=1,ior=2.418,rvar=0)
    def f(b):
        n=8; T=[b.verts.new((.36*math.cos((i+.5)*math.pi/4),.36*math.sin((i+.5)*math.pi/4),.3)) for i in range(n)]; G=[b.verts.new((.62*math.cos(i*math.pi/8),.62*math.sin(i*math.pi/8),.06)) for i in range(16)]; c=b.verts.new((0,0,-.55)); b.faces.new(T)
        for i in range(n): b.faces.new((T[i],G[2*i+1],G[(2*i+2)%16])) ; b.faces.new((T[i],G[(2*i+2)%16],T[(i+1)%n])); b.faces.new((T[i],G[2*i],G[2*i+1])) if 0 else None
        for i in range(n): b.faces.new((T[i],G[2*i],G[2*i+1])); b.faces.new((T[(i-1)%n],G[2*i],T[i])) if 0 else None
        for i in range(16): b.faces.new((G[i],c,G[(i+1)%16]))
    add(bm(f),d,(0,0,1.05),smooth=False)
    for i in range(4): a=R(45+90*i); curve([(.12*math.cos(a),.12*math.sin(a),.5),(.5*math.cos(a),.5*math.sin(a),.85),(.6*math.cos(a),.6*math.sin(a),1.2)],g,.05); ball(.075,g,(.58*math.cos(a),.58*math.sin(a),1.2))
    return dict(start=-28,pitch=6)
def bulb():
    lathe([(.3,-.42),(.34,-.3),(.5,.0),(.76,.4),(.86,.75),(.8,1.1),(.6,1.4),(.3,1.57),(0,1.62)],GLASS('#fff8ea'),c=(1,8)); s=mat('#c9ccd0',.26,1,rvar=.14)
    o=C.collection.objects[-1]; o.modifiers.clear(); z=o.modifiers.new('t','SOLIDIFY'); z.thickness=.03
    lathe([(0,-.5),(.36,-.5),(.36,-.38),(.31,-.34),(0,-.34)],WHITE()); lathe([(0,-.36),(.16,-.36),(.1,-.1),(.07,.25),(0,.27)],GLASS('#fff6df')); f=mat('#ff9a24',.5,emit=7); w=STEEL()
    for i in range(6):
        a=i*math.pi/3; x,y=math.cos(a),math.sin(a); curve([(.3*x,.3*y,.32),(.2*x,.2*y,1.12)],f,.04,bez=False); curve([(.05*x,.05*y,.2),(.3*x,.3*y,.32)],w,.012,bez=False); curve([(.2*x,.2*y,1.12),(0,0,1.2)],w,.012,bez=False)
    h=bpy.data.materials.new('halo'); h.use_nodes=True; T=h.node_tree; T.nodes.clear(); M=T.nodes.new('ShaderNodeMixShader'); E=T.nodes.new('ShaderNodeEmission'); E.inputs[0].default_value=lin('#ffa51f'); E.inputs[1].default_value=1.5; W=T.nodes.new('ShaderNodeLayerWeight'); W.inputs[0].default_value=.5; V=T.nodes.new('ShaderNodeMath'); V.operation='SUBTRACT'; V.inputs[0].default_value=1; X=T.nodes.new('ShaderNodeMath'); X.operation='POWER'; X.inputs[1].default_value=2.4; P=T.nodes.new('ShaderNodeMath'); P.operation='MULTIPLY'; P.inputs[1].default_value=.75
    T.links.new(W.outputs[1],V.inputs[1]); T.links.new(V.outputs[0],X.inputs[0]); T.links.new(X.outputs[0],P.inputs[0]); T.links.new(P.outputs[0],M.inputs[0]); T.links.new(T.nodes.new('ShaderNodeBsdfTransparent').outputs[0],M.inputs[1]); T.links.new(E.outputs[0],M.inputs[2]); T.links.new(M.outputs[0],T.nodes.new('ShaderNodeOutputMaterial').inputs[0]); q=ball(.66,h,(0,0,.74)); q.visible_shadow=False
    for i in range(4): torus(.3-.012*i,.055,s,(0,0,-.58-.125*i),(3,0,0))
    cyl(.28,.5,s,(0,0,-.75),r2=.29); lathe([(0,-1.2),(.1,-1.2),(.24,-1.04),(.24,-.98),(0,-.98)],BLK()); return dict(tilt=(0,14,0))
def drill():
    y=mat('#ee8a08',.42,bump=.14,scale=170,rvar=.1); k=mat('#17181b',.68,bump=.35,scale=120); cyl(.36,1.15,y,(-.2,0,.6),(0,90,0),bev=.1); cyl(.33,.18,k,(-.85,0,.6),(0,90,0),bev=.06); cyl(.31,.34,k,(.5,0,.6),(0,90,0),r2=.25,bev=.03); cyl(.21,.34,k,(.8,0,.6),(0,90,0),r2=.12,bev=.03)
    for i in range(3): torus(.33,.018,k,(.36+.09*i,0,.6),(0,90,0))
    s=STEEL(); cyl(.05,.62,s,(1.25,0,.6),(0,90,0),bev=.0)
    curve([(1.0+.5*t/40,.055*math.cos(t*.5),.6+.055*math.sin(t*.5)) for t in range(41)],s,.022)
    box((.44,.36,1.05),y,(-.38,0,-.08),(0,12,0),bev=.12); box((.4,.38,.6),k,(-.4,0,-.08),(0,12,0),bev=.1); box((.95,.52,.36),k,(-.42,0,-.78),bev=.08); box((.97,.54,.1),y,(-.42,0,-.62),bev=.04); box((.12,.16,.26),mat('#d5352a',.4),(-.05,0,.16),(0,12,0),bev=.05); return dict(start=22)
def shirt():
    b=mat('#1f6cc6',.88,sheen=.6,weave=.7,wscale=130,crease=.75,cvar=.08); P=[(-.42,1.05),(-.8,.92),(-1.35,.35),(-1.0,.0),(-.74,.24),(-.76,-1.1),(.76,-1.1),(.74,.24),(1.0,.0),(1.35,.35),(.8,.92),(.42,1.05),(.3,.88),(.12,.78),(-.12,.78),(-.3,.88)]
    plate(P,.44,b,.21); w=mat('#f7f7f5',.85,sheen=.4,weave=.6,wscale=130); curve([(-.43,-.17,1.04),(-.3,-.24,.84),(0,-.25,.7),(.3,-.24,.84),(.43,-.17,1.04)],w,.055); curve([(-.43,.1,1.04),(0,.18,1.0),(.43,.1,1.04)],w,.055)
    for s in(-1,1): curve([(s*1.31,-.2,.31),(s*1.02,-.2,.02)],w,.04,bez=False); curve([(s*1.31,.2,.31),(s*1.02,.2,.02)],w,.04,bez=False)
    ball(.13,mat('#f47b20',.5),(.36,-.215,.42),(1,.2,1)); return dict(start=-24)
def gift():
    r=mat('#b3141c',.3,coat=.5,crease=.12,bump=.06,scale=70,rvar=.14); g=mat('#e8b440',.3,.55,sheen=.4,aniso=.7,lines=9); box((1.6,1.6,1.3),r,(0,0,-.4),bev=.04); box((1.74,1.74,.36),r,(0,0,.36),bev=.05)
    for d in((.3,1.63,1.32),(1.63,.3,1.32)): box(d,g,(0,0,-.4),bev=.02)
    for d in((.32,1.77,.38),(1.77,.32,.38)): box(d,g,(0,0,.36),bev=.02)
    for a in(35,145,215,325): 
        o=torus(.34,.075,g,(.42*math.cos(R(a)),.42*math.sin(R(a)),.78),(78,0,a),(1.25,.72,2.1))
    ball(.17,g,(0,0,.72)); return dict(start=28,pitch=6)
M=dict(zip(['ecommerce-smart-gadgets','ecommerce-beauty-products','ecommerce-drinkware','ecommerce-fitness-wellness','ecommerce-home-living','ecommerce-pet-supplies','ecommerce-baby-products','ecommerce-outdoor-camping','wholesale-household-goods','wholesale-bags-luggage','wholesale-stationery','wholesale-fashion-jewelry','wholesale-led-lighting','wholesale-hardware-tools','wholesale-clothing-textiles','wholesale-seasonal-decor'],[watch,serum,tumbler,dumbbell,lamp,bowl,bottle,tent,spray,suitcase,notebook,ring,bulb,drill,shirt,gift]))

HDRI=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'studio.exr'); HROT=0; HPOW=1.0   # image based lighting
def studio(size,samples):
    s=C.scene; s.render.engine='CYCLES'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=16; s.cycles.transmission_bounces=12; s.cycles.caustics_refractive=False; s.cycles.caustics_reflective=False; s.cycles.sample_clamp_indirect=6; s.render.film_transparent=True; s.cycles.film_transparent_glass=True; s.cycles.film_transparent_roughness=.05; s.render.film_transparent=True; s.render.resolution_x=s.render.resolution_y=size; s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=-.3; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; T=w.node_tree; bg=T.nodes['Background']; e=T.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(HDRI); mp=T.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,R(HROT)); T.links.new(T.nodes.new('ShaderNodeTexCoord').outputs['Generated'],mp.inputs['Vector']); T.links.new(mp.outputs[0],e.inputs['Vector']); ad=T.nodes.new('ShaderNodeMix'); ad.data_type='RGBA'; ad.blend_type='ADD'; ad.inputs[0].default_value=1; ad.inputs[7].default_value=(.3,.31,.33,1); T.links.new(e.outputs[0],ad.inputs[6]); T.links.new(ad.outputs[2],bg.inputs[0]); bg.inputs[1].default_value=HPOW
    for loc,e,sz,c in(((-4,-5,6),150,3,(1,.97,.93)),((3,5,5),130,2.4,(1,1,1))):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=sz; l.color=c; o=bpy.data.objects.new('l',l); C.collection.objects.link(o); o.location=loc; o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c=bpy.data.cameras.new('c'); c.type='PERSP'; c.lens=85; o=bpy.data.objects.new('c',c); C.collection.objects.link(o); s.camera=o; return o
def build(slug,size=256,samples=48):
    reset(); o=M[slug](); cam=studio(size,samples); C.view_layer.update(); obs=[x for x in C.collection.objects if x.type in('MESH','CURVE')]
    spin=bpy.data.objects.new('spin',None); tilt=bpy.data.objects.new('tilt',None)
    for x in(spin,tilt): C.collection.objects.link(x)
    tilt.parent=spin; yaw=o.get('yaw',0); 
    for x in obs: x.parent=tilt
    tilt.rotation_euler=(Matrix.Rotation(R(o.get('tilt',(0,0,0))[0]),3,'X')@Matrix.Rotation(R(o.get('tilt',(0,0,0))[1]),3,'Y')@Matrix.Rotation(R(yaw),3,'Z')).to_euler(); C.view_layer.update(); dg=C.evaluated_depsgraph_get(); P=[]
    for x in obs:
        e=x.evaluated_get(dg); me=e.to_mesh(); P+=[e.matrix_world@v.co for v in me.vertices]; e.to_mesh_clear()
    z0=min(p.z for p in P); z1=max(p.z for p in P); cx=(min(p.x for p in P)+max(p.x for p in P))/2; cy=(min(p.y for p in P)+max(p.y for p in P))/2; rad=max(math.hypot(p.x-cx,p.y-cy) for p in P); h=(z1-z0)/2
    tilt.location=(-cx,-cy,-(z0+z1)/2); pitch=R(14+o.get('pitch',0)); fit=max(rad,h*math.cos(pitch)+rad*math.sin(pitch)); D=fit*1.05/math.tan(math.atan(18/85)); D+=rad*.5
    cam.location=(0,-D*math.cos(pitch),D*math.sin(pitch)); cam.rotation_euler=(math.pi/2-pitch,0,0); return spin,o.get('start',0)
