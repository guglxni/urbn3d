"""What is actually filled in, across the whole Navi Mumbai building file?"""
import pyarrow.parquet as pq
import numpy as np
from collections import Counter
P='/Volumes/MacExt/Backups/dotfiles/hermes/cache/scratch/urbn3d-work/work/navi-mumbai/ov/building.parquet'
f=pq.ParquetFile(P)
COLS=['height','num_floors','roof_shape','roof_material','roof_color','roof_direction',
      'roof_orientation','roof_height','facade_color','facade_material','class','subtype']
tot=Counter(); filled=Counter()
frac=Counter()
for rg in range(f.num_row_groups):
    t=f.read_row_group(rg, columns=COLS)
    n=t.num_rows
    for c in COLS:
        col=t[c].to_pylist()
        have=sum(1 for v in col if v is not None and v != '')
        filled[c]+=have; tot[c]+=n
print(f"{'field':<18} {'filled':>9} {'of':>9}   {'%':>6}")
for c in COLS:
    pct=100*filled[c]/max(tot[c],1)
    print(f"{c:<18} {filled[c]:>9} {tot[c]:>9}   {pct:>5.1f}%")
print()
print("sample of roof_shape values:", end=' ')
t=f.read_row_group(0, columns=['roof_shape'])
vals=[v for v in t['roof_shape'].to_pylist() if v][:12]
print(vals)
