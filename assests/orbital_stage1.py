"""ORBITAL master satellite - Stage 1: bus + solar wings. Blender 5.2 LTS.
Axes: +X flight, +/-Y solar wings, -Z nadir (Earth). Units: metres.
Never overwrites: each run saves the next version number."""
import bpy, bmesh, math, random, os
from mathutils import Vector, Matrix, noise

random.seed(7)
BX, BY, BZ = 1.40, 1.30, 1.90                       # bus size
PANEL_W, PANEL_L, GAP = 1.30, 1.05, 0.07            # solar panel width (X), length (Y)
N_PANELS, COLS, ROWS, YOKE = 3, 8, 6, 0.55

try: HERE = os.path.dirname(os.path.abspath(__file__))
except NameError: HERE = ""
OUT = os.environ.get("ORBITAL_OUT") or (HERE if os.path.isdir(HERE) else os.path.expanduser("~/ORBITAL_blender"))
os.makedirs(OUT, exist_ok=True)
VER = 1
while os.path.exists(os.path.join(OUT, f"orbital_satellite_v{VER:03d}.blend")): VER += 1
TAG = f"v{VER:03d}"

# New scene, so anything already open is left untouched
scene = bpy.data.scenes.new(f"ORBITAL_{TAG}")
if bpy.context.window: bpy.context.window.scene = scene

def material(name, color, metal, rough, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat
    return m

GOLD = material("MLI_Gold", (0.83, 0.52, 0.14), 1.0, 0.34)
DARK = material("Structure_Dark", (0.045, 0.048, 0.055), 0.8, 0.45)
ALU = material("Aluminium", (0.55, 0.57, 0.60), 1.0, 0.38)
CELLS = [material(f"PV_Cell_{i}", c, 0.55, 0.24, 0.3) for i, c in
         enumerate([(0.012,0.028,0.11), (0.018,0.040,0.15), (0.008,0.020,0.08)])]
BUSBAR = material("PV_Busbar", (0.30, 0.33, 0.38), 1.0, 0.4)
WHITE = material("Radiator", (0.72, 0.74, 0.76), 0.6, 0.18)

def link(obj, parent=None, loc=None):
    scene.collection.objects.link(obj)
    if parent: obj.parent = parent
    if loc is not None: obj.location = loc
    return obj

def empty(name, parent=None, loc=(0,0,0)):
    o = link(bpy.data.objects.new(name, None), parent, loc); o.empty_display_size = 0.2
    return o

class Build:
    """Collects many parts into one mesh (fewer draw calls in Three.js)."""
    def __init__(self): self.v, self.f, self.m, self.mats = [], [], [], []
    def add(self, verts, faces, mat):
        if mat not in self.mats: self.mats.append(mat)
        n = len(self.v); self.v += [tuple(p) for p in verts]
        self.f += [[n+i for i in f] for f in faces]; self.m += [self.mats.index(mat)]*len(faces)
    def bm(self, bm, mat):
        bm.verts.index_update()
        self.add([v.co.copy() for v in bm.verts], [[v.index for v in f.verts] for f in bm.faces], mat); bm.free()
    def box(self, c, s, mat, bevel=0.0):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.scale(bm, vec=s, verts=bm.verts)
        if bevel: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=1, affect='EDGES')
        bmesh.ops.translate(bm, vec=c, verts=bm.verts); self.bm(bm, mat)
    def cyl(self, c, r, depth, mat, axis='Z', seg=10):
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=depth)
        if axis != 'Z':
            bmesh.ops.rotate(bm, verts=bm.verts, matrix=Matrix.Rotation(math.pi/2, 3, 'Y' if axis=='X' else 'X'))
        bmesh.ops.translate(bm, vec=c, verts=bm.verts); self.bm(bm, mat)
    def rod(self, a, b, r, mat, seg=8):
        a, b = Vector(a), Vector(b); d = b - a
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d.length)
        bmesh.ops.transform(bm, verts=bm.verts, matrix=Matrix.Translation((a+b)/2) @ d.to_track_quat('Z','Y').to_matrix().to_4x4())
        self.bm(bm, mat)
    def quad(self, x0, x1, y0, y1, z, mat):
        self.add([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)], [[0,1,2,3]], mat)
    def make(self, name, parent, loc=(0,0,0)):
        me = bpy.data.meshes.new(name); me.from_pydata(self.v, [], self.f)
        for m in self.mats: me.materials.append(m)
        for p, i in zip(me.polygons, self.m):
            p.material_index = i; p.use_smooth = self.mats[i] == GOLD
        me.update()
        return link(bpy.data.objects.new(name, me), parent, loc)

def foil(b, centre, u, v, normal, w, h, nu, nv):
    """Crinkled insulation blanket: real geometry, so it survives GLB export."""
    c, u, v, n = map(Vector, (centre, u, v, normal)); verts, faces = [], []
    for j in range(nv+1):
        for i in range(nu+1):
            p = c + u*((i/nu-0.5)*w) + v*((j/nv-0.5)*h)
            edge = i in (0,nu) or j in (0,nv)
            d = 0.0 if edge else 0.010 + 0.006*noise.noise(p*4.5) + 0.0035*noise.noise(p*13.0)
            verts.append(p + n*d)
    for j in range(nv):
        for i in range(nu):
            a = j*(nu+1)+i; q = (a, a+1, a+nu+2, a+nu+1)
            faces += [q[:3], (q[0], q[2], q[3])]
    if u.cross(v).dot(n) < 0: faces = [f[::-1] for f in faces]
    b.add(verts, faces, GOLD)

root = empty("ORBITAL_SATELLITE")
bus_root = empty("Spacecraft_Bus", root)

# ---------- Bus ----------
core = Build(); core.box((0,0,0), (BX-0.02, BY-0.02, BZ-0.02), DARK, 0.02)
for sx in (-1,1):                                    # corner longerons
    for sy in (-1,1): core.box((sx*BX/2, sy*BY/2, 0), (0.07,0.07,BZ+0.04), DARK, 0.012)
for z in (-BZ/2, -0.16, BZ/2):                       # ring frames / seams
    for s in (-1,1):
        core.box((0, s*BY/2, z), (BX, 0.05, 0.05), ALU, 0.008)
        core.box((s*BX/2, 0, z), (0.05, BY, 0.05), ALU, 0.008)
core.make("Bus_Structure", bus_root)

mli = Build()
for z, h, nv in ((-0.55, 0.72, 10), (0.395, 1.04, 14)):
    for s in (-1,1):
        foil(mli, (0, s*(BY/2-0.004), z), (1,0,0), (0,0,1), (0,s,0), BX-0.09, h, 28, int(nv*1.6))
    foil(mli, (BX/2-0.004, 0, z), (0,1,0), (0,0,1), (1,0,0), BY-0.09, h, 26, int(nv*1.6))
foil(mli, (-BX/2+0.004, 0, -0.55), (0,1,0), (0,0,1), (-1,0,0), BY-0.09, 0.72, 26, 16)
mli.make("Bus_Thermal_Blankets", bus_root)

det = Build()
det.box((-BX/2-0.018, 0, 0.395), (0.03, BY-0.2, 0.94), WHITE, 0.006)   # radiator (-X)
for k in range(1,8): det.box((-BX/2-0.035, 0, -0.075+k*0.1175), (0.006, BY-0.22, 0.006), ALU)
det.box((BX/2+0.035, -0.22, 0.38), (0.035, 0.52, 0.68), DARK, 0.012)    # access panel (+X)
for dy in (-0.23, 0.23):
    for dz in (-0.31, 0.31): det.cyl((BX/2+0.057, -0.22+dy, 0.38+dz), 0.016, 0.012, ALU, 'X', 6)
for z in (-BZ/2, -0.16, BZ/2):                                          # bolts
    for k in range(9):
        t = -0.5 + k/8.0
        for s in (-1,1):
            det.cyl((t*(BX-0.14), s*(BY/2+0.03), z), 0.012, 0.012, ALU, 'Y', 6)
            det.cyl((s*(BX/2+0.03), t*(BY-0.14), z), 0.012, 0.012, ALU, 'X', 6)
for s in (-1,1):                                                        # top and bottom decks
    det.box((0,0,s*(BZ/2+0.02)), (BX-0.12, BY-0.12, 0.035), DARK, 0.012)
    det.cyl((0,0,s*(BZ/2+0.055)), 0.42, 0.05, ALU, seg=40)
    det.cyl((0,0,s*(BZ/2+0.085)), 0.36, 0.02, DARK, seg=40)
for s in (-1,1):                                                        # array drive housings
    det.cyl((0, s*(BY/2+0.07), 0), 0.17, 0.11, DARK, 'Y', 24)
    det.cyl((0, s*(BY/2+0.13), 0), 0.12, 0.03, ALU, 'Y', 24)
det.make("Bus_Details", bus_root)

# ---------- Solar wings ----------
def wing(name, side):
    """side +1 = +Y (left), -1 = -Y (right). Root origin is the drive axis (rotate about Y).
    Each panel origin is its hinge line (rotate about X to fold)."""
    hinge0 = side*(BY/2+0.145)
    w = empty(name, root, (0, hinge0, 0))
    y = Build()
    y.cyl((0, side*0.04, 0), 0.06, 0.08, ALU, 'Y', 16)
    for x in (-0.48, 0.48): y.rod((0, side*0.08, 0), (x, side*(YOKE-0.03), 0), 0.022, ALU)
    y.rod((-0.50, side*(YOKE-0.03), 0), (0.50, side*(YOKE-0.03), 0), 0.022, ALU)
    y.make(f"{name}_Yoke", w)
    parent, offset = w, YOKE
    for i in range(N_PANELS):
        p = Build(); s = side
        p.box((0, s*PANEL_L/2, -0.012), (PANEL_W, PANEL_L, 0.022), DARK, 0.004)
        for x in (-PANEL_W/2, PANEL_W/2): p.box((x, s*PANEL_L/2, 0), (0.035, PANEL_L+0.02, 0.048), ALU, 0.006)
        for yy in (0, PANEL_L): p.box((0, s*yy, 0), (PANEL_W, 0.030, 0.042), ALU, 0.006)
        for x in (-PANEL_W/4, PANEL_W/4):                               # rear stiffeners, hinges
            p.box((x, s*PANEL_L/2, -0.036), (0.03, PANEL_L-0.06, 0.025), ALU)
        for x in (-0.48, 0.48):
            p.cyl((x, s*-0.012, 0), 0.028, 0.13, ALU, 'X', 10)
            for dx in (-0.075, 0.075): p.cyl((x+dx, s*-0.012, 0), 0.034, 0.022, DARK, 'X', 10)
        cw, cl = (PANEL_W-0.08)/COLS, (PANEL_L-0.08)/ROWS
        for c in range(COLS):
            for r in range(ROWS):
                x0 = -PANEL_W/2+0.04+c*cw+0.006; x1 = x0+cw-0.012
                a, bb = 0.04+r*cl+0.006, 0.04+(r+1)*cl-0.006
                y0, y1 = sorted((s*a, s*bb)); k = 0.018
                z = 0.002
                pts = [(x0+k,y0,z),(x1-k,y0,z),(x1,y0+k,z),(x1,y1-k,z),(x1-k,y1,z),(x0+k,y1,z),(x0,y1-k,z),(x0,y0+k,z)]
                p.add(pts, [list(range(8))], random.choice(CELLS))
                for f in (0.33, 0.67):
                    bx = x0+(x1-x0)*f
                    p.quad(bx-0.0016, bx+0.0016, y0, y1, z+0.0008, BUSBAR)
        parent = p.make(f"{name}_Panel_{i+1}", parent, (0, side*offset, 0))
        offset = PANEL_L + GAP
    return w

wing("Solar_Array_Left", 1); wing("Solar_Array_Right", -1)

# ---------- Lighting and camera ----------
def aim(o, target=(0,0,0)):
    o.rotation_euler = (Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

world = bpy.data.worlds.new("Studio"); world.use_nodes = True; scene.world = world
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.012, 0.016, 0.028, 1); bg.inputs["Strength"].default_value = 0.6
sun = bpy.data.lights.new("Sun", 'SUN'); sun.energy = 3.2; sun.color = (1.0, 0.95, 0.88); sun.angle = 0.02
aim(link(bpy.data.objects.new("Sun", sun), loc=(5,-3,6)))
for name, loc, power, size, col in (("Earth_Bounce",(-1,-3,-5),140,5,(0.35,0.55,1.0)),
                                    ("Rim",(-6,4,2),320,2,(0.8,0.88,1.0)),
                                    ("Softbox",(3,-5,7),420,6,(1,1,1))):
    l = bpy.data.lights.new(name, 'AREA'); l.energy, l.size, l.color = power, size, col
    aim(link(bpy.data.objects.new(name, l), loc=loc))
cam = bpy.data.cameras.new("Inspect_Cam"); cam.lens = 58
co = link(bpy.data.objects.new("Inspect_Cam", cam), loc=(12.6, -8.2, 7.4)); aim(co); scene.camera = co

scene.render.engine = 'CYCLES'; scene.cycles.samples = 96; scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 1600, 1000
scene.view_settings.view_transform = 'AgX'

# ---------- Report, save, render ----------
bpy.context.view_layer.update()
tris = sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in scene.collection.objects if o.type=='MESH')
print("TRIANGLES:", tris)
blend = os.path.join(OUT, f"orbital_satellite_{TAG}.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend, copy=True)
scene.render.filepath = os.path.join(OUT, f"preview_three_quarter_{TAG}.png")
bpy.ops.render.render(write_still=True, scene=scene.name)
print("SAVED:", blend)
