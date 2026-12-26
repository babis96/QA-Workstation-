"""Read a private Playwright archive on stdin. Only aggregate event counts leave this process."""
import io,json,sys,zipfile,collections
counts=collections.Counter()
with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read(50000001))) as z:
    streams=[f for f in z.infolist() if f.filename.endswith(('.trace','.network'))]
    if not streams or len(streams)>100 or sum(f.file_size for f in streams)>64000000: raise ValueError('invalid trace')
    for f in streams:
        with z.open(f) as stream:
            for line in stream:
                if len(line)>4000000:raise ValueError('large event')
                event=json.loads(line)
                name=event['type']
                counts[name if name in ('before','after','event','resource-snapshot','frame-snapshot','console','log') else 'other']+=1
if not counts:raise ValueError('empty trace')
print(json.dumps(counts))
