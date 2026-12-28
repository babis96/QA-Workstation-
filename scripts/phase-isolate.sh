#!/bin/bash
set -euo pipefail
exec unshare --user --map-root-user --net -- python3 -c '
import socket,fcntl,struct,os,sys
with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as s:
 fcntl.ioctl(s,0x8914,struct.pack("16sH22x",b"lo",9))
if [x.split(":")[0].strip() for x in open("/proc/net/dev").readlines()[2:]]!=["lo"]:sys.exit("unexpected interface")
os.environ["QA_ISOLATED"]="1"
os.execvp(sys.argv[1],sys.argv[1:])
' "$@"
