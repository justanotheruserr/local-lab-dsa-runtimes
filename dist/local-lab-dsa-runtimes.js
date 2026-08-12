const Wt = "0.1.0", Xt = "justanotheruserr", Jt = "local-lab-dsa-runtimes", qt = `v${Wt}`, ue = `https://raw.githubusercontent.com/${Xt}/${Jt}/${qt}`, Z = {
  clang: {
    url: `${ue}/assets/clang.wasm`,
    sha256: "2a466f0e990329d3230b869d04fc20803eae96a7feb3a3f6c93e25a77b8aed1d"
  },
  linker: {
    url: `${ue}/assets/wasm-ld.wasm`,
    sha256: "36419ed202011765222098d7701218378b67f634d50f0a4625059ae2c9860f48"
  },
  cppFileSystem: {
    url: `${ue}/assets/clang-fs.tar.gz`,
    sha256: "7ed12063619882e4dfa710ab371fc91848b256f85a4075747e8bd5c167902b50"
  },
  javaTools: {
    url: `${ue}/assets/tools.jar`,
    sha256: "d7c44c575209ffec22ed6ca40f2a3ef0e0b710c303d1bf8c51cbc937ea29942a"
  }
}, ve = {
  version: "0.27.7",
  scriptUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js",
  indexUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
}, Qt = {
  version: "4.3",
  scriptUrl: "https://cjrtnc.leaningtech.com/4.3/loader.js"
};
class Re extends Error {
  diagnostics;
  constructor(n, e) {
    super(n), this.name = "CompilationError", this.diagnostics = e;
  }
}
var en = Object.defineProperty, tn = (t, n, e) => n in t ? en(t, n, { enumerable: !0, configurable: !0, writable: !0, value: e }) : t[n] = e, te = (t, n, e) => tn(t, typeof n != "symbol" ? n + "" : n, e), Fe;
(function(t) {
  t[t.SUCCESS = 0] = "SUCCESS", t[t.E2BIG = 1] = "E2BIG", t[t.EACCESS = 2] = "EACCESS", t[t.EADDRINUSE = 3] = "EADDRINUSE", t[t.EADDRNOTAVAIL = 4] = "EADDRNOTAVAIL", t[t.EAFNOSUPPORT = 5] = "EAFNOSUPPORT", t[t.EAGAIN = 6] = "EAGAIN", t[t.EALREADY = 7] = "EALREADY", t[t.EBADF = 8] = "EBADF", t[t.EBADMSG = 9] = "EBADMSG", t[t.EBUSY = 10] = "EBUSY", t[t.ECANCELED = 11] = "ECANCELED", t[t.ECHILD = 12] = "ECHILD", t[t.ECONNABORTED = 13] = "ECONNABORTED", t[t.ECONNREFUSED = 14] = "ECONNREFUSED", t[t.ECONNRESET = 15] = "ECONNRESET", t[t.EDEADLK = 16] = "EDEADLK", t[t.EDESTADDRREQ = 17] = "EDESTADDRREQ", t[t.EDOM = 18] = "EDOM", t[t.EDQUOT = 19] = "EDQUOT", t[t.EEXIST = 20] = "EEXIST", t[t.EFAULT = 21] = "EFAULT", t[t.EFBIG = 22] = "EFBIG", t[t.EHOSTUNREACH = 23] = "EHOSTUNREACH", t[t.EIDRM = 24] = "EIDRM", t[t.EILSEQ = 25] = "EILSEQ", t[t.EINPROGRESS = 26] = "EINPROGRESS", t[t.EINTR = 27] = "EINTR", t[t.EINVAL = 28] = "EINVAL", t[t.EIO = 29] = "EIO", t[t.EISCONN = 30] = "EISCONN", t[t.EISDIR = 31] = "EISDIR", t[t.ELOOP = 32] = "ELOOP", t[t.EMFILE = 33] = "EMFILE", t[t.EMLINK = 34] = "EMLINK", t[t.EMSGSIZE = 35] = "EMSGSIZE", t[t.EMULTIHOP = 36] = "EMULTIHOP", t[t.ENAMETOOLONG = 37] = "ENAMETOOLONG", t[t.ENETDOWN = 38] = "ENETDOWN", t[t.ENETRESET = 39] = "ENETRESET", t[t.ENETUNREACH = 40] = "ENETUNREACH", t[t.ENFILE = 41] = "ENFILE", t[t.ENOBUFS = 42] = "ENOBUFS", t[t.ENODEV = 43] = "ENODEV", t[t.ENOENT = 44] = "ENOENT", t[t.ENOEXEC = 45] = "ENOEXEC", t[t.ENOLCK = 46] = "ENOLCK", t[t.ENOLINK = 47] = "ENOLINK", t[t.ENOMEM = 48] = "ENOMEM", t[t.ENOMSG = 49] = "ENOMSG", t[t.ENOPROTOOPT = 50] = "ENOPROTOOPT", t[t.ENOSPC = 51] = "ENOSPC", t[t.ENOSYS = 52] = "ENOSYS", t[t.ENOTCONN = 53] = "ENOTCONN", t[t.ENOTDIR = 54] = "ENOTDIR", t[t.ENOTEMPTY = 55] = "ENOTEMPTY", t[t.ENOTRECOVERABLE = 56] = "ENOTRECOVERABLE", t[t.ENOTSOCK = 57] = "ENOTSOCK", t[t.ENOTSUP = 58] = "ENOTSUP", t[t.ENOTTY = 59] = "ENOTTY", t[t.ENXIO = 60] = "ENXIO", t[t.EOVERFLOW = 61] = "EOVERFLOW", t[t.EOWNERDEAD = 62] = "EOWNERDEAD", t[t.EPERM = 63] = "EPERM", t[t.EPIPE = 64] = "EPIPE", t[t.EPROTO = 65] = "EPROTO", t[t.EPROTONOSUPPORT = 66] = "EPROTONOSUPPORT", t[t.EPROTOTYPE = 67] = "EPROTOTYPE", t[t.ERANGE = 68] = "ERANGE", t[t.EROFS = 69] = "EROFS", t[t.ESPIPE = 70] = "ESPIPE", t[t.ESRCH = 71] = "ESRCH", t[t.ESTALE = 72] = "ESTALE", t[t.ETIMEDOUT = 73] = "ETIMEDOUT", t[t.ETXTBSY = 74] = "ETXTBSY", t[t.EXDEV = 75] = "EXDEV", t[t.ENOTCAPABLE = 76] = "ENOTCAPABLE";
})(Fe || (Fe = {}));
var ze;
(function(t) {
  t[t.REALTIME = 0] = "REALTIME", t[t.MONOTONIC = 1] = "MONOTONIC", t[t.PROCESS_CPUTIME_ID = 2] = "PROCESS_CPUTIME_ID", t[t.THREAD_CPUTIME_ID = 3] = "THREAD_CPUTIME_ID";
})(ze || (ze = {}));
var re;
(function(t) {
  t[t.SET = 0] = "SET", t[t.CUR = 1] = "CUR", t[t.END = 2] = "END";
})(re || (re = {}));
var Ge;
(function(t) {
  t[t.UNKNOWN = 0] = "UNKNOWN", t[t.BLOCK_DEVICE = 1] = "BLOCK_DEVICE", t[t.CHARACTER_DEVICE = 2] = "CHARACTER_DEVICE", t[t.DIRECTORY = 3] = "DIRECTORY", t[t.REGULAR_FILE = 4] = "REGULAR_FILE", t[t.SOCKET_DGRAM = 5] = "SOCKET_DGRAM", t[t.SOCKET_STREAM = 6] = "SOCKET_STREAM", t[t.SYMBOLIC_LINK = 7] = "SYMBOLIC_LINK";
})(Ge || (Ge = {}));
var He;
(function(t) {
  t[t.DIR = 0] = "DIR";
})(He || (He = {}));
var Ve;
(function(t) {
  t[t.CLOCK = 0] = "CLOCK", t[t.FD_READ = 1] = "FD_READ", t[t.FD_WRITE = 2] = "FD_WRITE";
})(Ve || (Ve = {}));
const D = {
  FD_DATASYNC: BigInt(1) << BigInt(0),
  FD_READ: BigInt(1) << BigInt(1),
  FD_SEEK: BigInt(1) << BigInt(2),
  FD_FDSTAT_SET_FLAGS: BigInt(1) << BigInt(3),
  FD_SYNC: BigInt(1) << BigInt(4),
  FD_TELL: BigInt(1) << BigInt(5),
  FD_WRITE: BigInt(1) << BigInt(6),
  FD_ADVISE: BigInt(1) << BigInt(7),
  FD_ALLOCATE: BigInt(1) << BigInt(8),
  PATH_CREATE_DIRECTORY: BigInt(1) << BigInt(9),
  PATH_CREATE_FILE: BigInt(1) << BigInt(10),
  PATH_LINK_SOURCE: BigInt(1) << BigInt(11),
  PATH_LINK_TARGET: BigInt(1) << BigInt(12),
  PATH_OPEN: BigInt(1) << BigInt(13),
  FD_READDIR: BigInt(1) << BigInt(14),
  PATH_READLINK: BigInt(1) << BigInt(15),
  PATH_RENAME_SOURCE: BigInt(1) << BigInt(16),
  PATH_RENAME_TARGET: BigInt(1) << BigInt(17),
  PATH_FILESTAT_GET: BigInt(1) << BigInt(18),
  PATH_FILESTAT_SET_SIZE: BigInt(1) << BigInt(19),
  PATH_FILESTAT_SET_TIMES: BigInt(1) << BigInt(20),
  FD_FILESTAT_GET: BigInt(1) << BigInt(21),
  FD_FILESTAT_SET_SIZE: BigInt(1) << BigInt(22),
  FD_FILESTAT_SET_TIMES: BigInt(1) << BigInt(23),
  PATH_SYMLINK: BigInt(1) << BigInt(24),
  PATH_REMOVE_DIRECTORY: BigInt(1) << BigInt(25),
  PATH_UNLINK_FILE: BigInt(1) << BigInt(26),
  POLL_FD_READWRITE: BigInt(1) << BigInt(27),
  SOCK_SHUTDOWN: BigInt(1) << BigInt(28),
  SOCK_ACCEPT: BigInt(1) << BigInt(29)
};
var ae;
(function(t) {
  t[t.CUR = 0] = "CUR", t[t.END = 1] = "END", t[t.SET = 2] = "SET";
})(ae || (ae = {}));
D.FD_DATASYNC | D.FD_READ | D.FD_SEEK | D.FD_FDSTAT_SET_FLAGS | D.FD_SYNC | D.FD_TELL | D.FD_WRITE | D.FD_ADVISE | D.FD_ALLOCATE | D.PATH_CREATE_DIRECTORY | D.PATH_CREATE_FILE | D.PATH_LINK_SOURCE | D.PATH_LINK_TARGET | D.PATH_OPEN | D.FD_READDIR | D.PATH_READLINK | D.PATH_RENAME_SOURCE | D.PATH_RENAME_TARGET | D.PATH_FILESTAT_GET | D.PATH_FILESTAT_SET_SIZE | D.PATH_FILESTAT_SET_TIMES | D.FD_FILESTAT_GET | D.FD_FILESTAT_SET_SIZE | D.FD_FILESTAT_SET_TIMES | D.PATH_SYMLINK | D.PATH_REMOVE_DIRECTORY | D.PATH_UNLINK_FILE | D.POLL_FD_READWRITE | D.SOCK_SHUTDOWN | D.SOCK_ACCEPT;
ae.CUR + "", re.CUR, ae.END + "", re.END, ae.SET + "", re.SET;
const yt = 'var Tt=Object.defineProperty;var Ct=(s,C,b)=>C in s?Tt(s,C,{enumerable:!0,configurable:!0,writable:!0,value:b}):s[C]=b;var d=(s,C,b)=>Ct(s,typeof C!="symbol"?C+"":C,b);(function(){"use strict";var s=(e=>(e[e.SUCCESS=0]="SUCCESS",e[e.E2BIG=1]="E2BIG",e[e.EACCESS=2]="EACCESS",e[e.EADDRINUSE=3]="EADDRINUSE",e[e.EADDRNOTAVAIL=4]="EADDRNOTAVAIL",e[e.EAFNOSUPPORT=5]="EAFNOSUPPORT",e[e.EAGAIN=6]="EAGAIN",e[e.EALREADY=7]="EALREADY",e[e.EBADF=8]="EBADF",e[e.EBADMSG=9]="EBADMSG",e[e.EBUSY=10]="EBUSY",e[e.ECANCELED=11]="ECANCELED",e[e.ECHILD=12]="ECHILD",e[e.ECONNABORTED=13]="ECONNABORTED",e[e.ECONNREFUSED=14]="ECONNREFUSED",e[e.ECONNRESET=15]="ECONNRESET",e[e.EDEADLK=16]="EDEADLK",e[e.EDESTADDRREQ=17]="EDESTADDRREQ",e[e.EDOM=18]="EDOM",e[e.EDQUOT=19]="EDQUOT",e[e.EEXIST=20]="EEXIST",e[e.EFAULT=21]="EFAULT",e[e.EFBIG=22]="EFBIG",e[e.EHOSTUNREACH=23]="EHOSTUNREACH",e[e.EIDRM=24]="EIDRM",e[e.EILSEQ=25]="EILSEQ",e[e.EINPROGRESS=26]="EINPROGRESS",e[e.EINTR=27]="EINTR",e[e.EINVAL=28]="EINVAL",e[e.EIO=29]="EIO",e[e.EISCONN=30]="EISCONN",e[e.EISDIR=31]="EISDIR",e[e.ELOOP=32]="ELOOP",e[e.EMFILE=33]="EMFILE",e[e.EMLINK=34]="EMLINK",e[e.EMSGSIZE=35]="EMSGSIZE",e[e.EMULTIHOP=36]="EMULTIHOP",e[e.ENAMETOOLONG=37]="ENAMETOOLONG",e[e.ENETDOWN=38]="ENETDOWN",e[e.ENETRESET=39]="ENETRESET",e[e.ENETUNREACH=40]="ENETUNREACH",e[e.ENFILE=41]="ENFILE",e[e.ENOBUFS=42]="ENOBUFS",e[e.ENODEV=43]="ENODEV",e[e.ENOENT=44]="ENOENT",e[e.ENOEXEC=45]="ENOEXEC",e[e.ENOLCK=46]="ENOLCK",e[e.ENOLINK=47]="ENOLINK",e[e.ENOMEM=48]="ENOMEM",e[e.ENOMSG=49]="ENOMSG",e[e.ENOPROTOOPT=50]="ENOPROTOOPT",e[e.ENOSPC=51]="ENOSPC",e[e.ENOSYS=52]="ENOSYS",e[e.ENOTCONN=53]="ENOTCONN",e[e.ENOTDIR=54]="ENOTDIR",e[e.ENOTEMPTY=55]="ENOTEMPTY",e[e.ENOTRECOVERABLE=56]="ENOTRECOVERABLE",e[e.ENOTSOCK=57]="ENOTSOCK",e[e.ENOTSUP=58]="ENOTSUP",e[e.ENOTTY=59]="ENOTTY",e[e.ENXIO=60]="ENXIO",e[e.EOVERFLOW=61]="EOVERFLOW",e[e.EOWNERDEAD=62]="EOWNERDEAD",e[e.EPERM=63]="EPERM",e[e.EPIPE=64]="EPIPE",e[e.EPROTO=65]="EPROTO",e[e.EPROTONOSUPPORT=66]="EPROTONOSUPPORT",e[e.EPROTOTYPE=67]="EPROTOTYPE",e[e.ERANGE=68]="ERANGE",e[e.EROFS=69]="EROFS",e[e.ESPIPE=70]="ESPIPE",e[e.ESRCH=71]="ESRCH",e[e.ESTALE=72]="ESTALE",e[e.ETIMEDOUT=73]="ETIMEDOUT",e[e.ETXTBSY=74]="ETXTBSY",e[e.EXDEV=75]="EXDEV",e[e.ENOTCAPABLE=76]="ENOTCAPABLE",e))(s||{}),C=(e=>(e[e.REALTIME=0]="REALTIME",e[e.MONOTONIC=1]="MONOTONIC",e[e.PROCESS_CPUTIME_ID=2]="PROCESS_CPUTIME_ID",e[e.THREAD_CPUTIME_ID=3]="THREAD_CPUTIME_ID",e))(C||{}),b=(e=>(e[e.SET=0]="SET",e[e.CUR=1]="CUR",e[e.END=2]="END",e))(b||{}),D=(e=>(e[e.UNKNOWN=0]="UNKNOWN",e[e.BLOCK_DEVICE=1]="BLOCK_DEVICE",e[e.CHARACTER_DEVICE=2]="CHARACTER_DEVICE",e[e.DIRECTORY=3]="DIRECTORY",e[e.REGULAR_FILE=4]="REGULAR_FILE",e[e.SOCKET_DGRAM=5]="SOCKET_DGRAM",e[e.SOCKET_STREAM=6]="SOCKET_STREAM",e[e.SYMBOLIC_LINK=7]="SYMBOLIC_LINK",e))(D||{}),G=(e=>(e[e.DIR=0]="DIR",e))(G||{}),A=(e=>(e[e.CLOCK=0]="CLOCK",e[e.FD_READ=1]="FD_READ",e[e.FD_WRITE=2]="FD_WRITE",e))(A||{});const O={CREAT:1,DIRECTORY:2,EXCL:4,TRUNC:8},m={APPEND:1,DSYNC:2,NONBLOCK:4,RSYNC:8,SYNC:16},_={FD_DATASYNC:BigInt(1)<<BigInt(0),FD_READ:BigInt(1)<<BigInt(1),FD_SEEK:BigInt(1)<<BigInt(2),FD_FDSTAT_SET_FLAGS:BigInt(1)<<BigInt(3),FD_SYNC:BigInt(1)<<BigInt(4),FD_TELL:BigInt(1)<<BigInt(5),FD_WRITE:BigInt(1)<<BigInt(6),FD_ADVISE:BigInt(1)<<BigInt(7),FD_ALLOCATE:BigInt(1)<<BigInt(8),PATH_CREATE_DIRECTORY:BigInt(1)<<BigInt(9),PATH_CREATE_FILE:BigInt(1)<<BigInt(10),PATH_LINK_SOURCE:BigInt(1)<<BigInt(11),PATH_LINK_TARGET:BigInt(1)<<BigInt(12),PATH_OPEN:BigInt(1)<<BigInt(13),FD_READDIR:BigInt(1)<<BigInt(14),PATH_READLINK:BigInt(1)<<BigInt(15),PATH_RENAME_SOURCE:BigInt(1)<<BigInt(16),PATH_RENAME_TARGET:BigInt(1)<<BigInt(17),PATH_FILESTAT_GET:BigInt(1)<<BigInt(18),PATH_FILESTAT_SET_SIZE:BigInt(1)<<BigInt(19),PATH_FILESTAT_SET_TIMES:BigInt(1)<<BigInt(20),FD_FILESTAT_GET:BigInt(1)<<BigInt(21),FD_FILESTAT_SET_SIZE:BigInt(1)<<BigInt(22),FD_FILESTAT_SET_TIMES:BigInt(1)<<BigInt(23),PATH_SYMLINK:BigInt(1)<<BigInt(24),PATH_REMOVE_DIRECTORY:BigInt(1)<<BigInt(25),PATH_UNLINK_FILE:BigInt(1)<<BigInt(26),POLL_FD_READWRITE:BigInt(1)<<BigInt(27),SOCK_SHUTDOWN:BigInt(1)<<BigInt(28),SOCK_ACCEPT:BigInt(1)<<BigInt(29)},N={ATIM:1,ATIM_NOW:2,MTIM:4,MTIM_NOW:8},it={SUBSCRIPTION_CLOCK_ABSTIME:1},W=64,$=48,j=32;var M=(e=>(e[e.CUR=0]="CUR",e[e.END=1]="END",e[e.SET=2]="SET",e))(M||{});class X{constructor(t){d(this,"fs");d(this,"args");d(this,"env");d(this,"stdin");d(this,"stdout");d(this,"stderr");d(this,"debug");d(this,"isTTY");this.fs=(t==null?void 0:t.fs)??{},this.args=(t==null?void 0:t.args)??[],this.env=(t==null?void 0:t.env)??{},this.stdin=(t==null?void 0:t.stdin)??(()=>null),this.stdout=(t==null?void 0:t.stdout)??(()=>{}),this.stderr=(t==null?void 0:t.stderr)??(()=>{}),this.debug=t==null?void 0:t.debug,this.isTTY=!!(t!=null&&t.isTTY)}}class nt{constructor(t){d(this,"fs");d(this,"nextFD",10);d(this,"openMap",new Map);this.fs={...t},this.openMap.set(3,new u(this.fs,"/"))}openFile(t,i,n){const r=new I(t,n);i&&(r.buffer=new Uint8Array(new ArrayBuffer(1024),0,0));const a=this.nextFD;return this.openMap.set(a,r),this.nextFD++,[s.SUCCESS,a]}openDir(t,i){const n=new u(t,i),r=this.nextFD;return this.openMap.set(r,n),this.nextFD++,[s.SUCCESS,r]}hasDir(t,i){return i==="."?!0:t.containsDirectory(i)}open(t,i,n,r){const a=!!(n&O.CREAT),f=!!(n&O.DIRECTORY),c=!!(n&O.EXCL),o=!!(n&O.TRUNC),E=this.openMap.get(t);if(!(E instanceof u))return[s.EBADF];if(E.containsFile(i))return f?[s.ENOTDIR]:c?[s.EEXIST]:this.openFile(E.get(i),o,r);if(this.hasDir(E,i)){if(i===".")return this.openDir(this.fs,"/");const h=`/${i}/`,S=Object.entries(this.fs).filter(([g])=>g.startsWith(h));return this.openDir(Object.fromEntries(S),h)}else{if(a){const h=E.fullPath(i);return this.fs[h]={path:h,mode:"binary",content:new Uint8Array,timestamps:{access:new Date,modification:new Date,change:new Date}},this.openFile(this.fs[h],o,r)}return[s.ENOTCAPABLE]}}close(t){if(!this.openMap.has(t))return s.EBADF;const i=this.openMap.get(t);return i instanceof I&&i.sync(),this.openMap.delete(t),s.SUCCESS}read(t,i){const n=this.openMap.get(t);return!n||n instanceof u?[s.EBADF]:[s.SUCCESS,n.read(i)]}pread(t,i,n){const r=this.openMap.get(t);return!r||r instanceof u?[s.EBADF]:[s.SUCCESS,r.pread(i,n)]}write(t,i){const n=this.openMap.get(t);return!n||n instanceof u?s.EBADF:(n.write(i),s.SUCCESS)}pwrite(t,i,n){const r=this.openMap.get(t);return!r||r instanceof u?s.EBADF:(r.pwrite(i,n),s.SUCCESS)}sync(t){const i=this.openMap.get(t);return!i||i instanceof u?s.EBADF:(i.sync(),s.SUCCESS)}seek(t,i,n){const r=this.openMap.get(t);return!r||r instanceof u?[s.EBADF]:[s.SUCCESS,r.seek(i,n)]}tell(t){const i=this.openMap.get(t);return!i||i instanceof u?[s.EBADF]:[s.SUCCESS,i.tell()]}renumber(t,i){return!this.exists(t)||!this.exists(i)?s.EBADF:(t===i||(this.close(i),this.openMap.set(i,this.openMap.get(t))),s.SUCCESS)}unlink(t,i){const n=this.openMap.get(t);if(!(n instanceof u))return s.EBADF;if(!n.contains(i))return s.ENOENT;for(const r of Object.keys(this.fs))(r===n.fullPath(i)||r.startsWith(`${n.fullPath(i)}/`))&&delete this.fs[r];return s.SUCCESS}rename(t,i,n,r){const a=this.openMap.get(t),f=this.openMap.get(n);if(!(a instanceof u)||!(f instanceof u))return s.EBADF;if(!a.contains(i))return s.ENOENT;if(f.contains(r))return s.EEXIST;const c=a.fullPath(i),o=f.fullPath(r);for(const E of Object.keys(this.fs))if(E.startsWith(c)){const h=E.replace(c,o);this.fs[h]=this.fs[E],this.fs[h].path=h,delete this.fs[E]}return s.SUCCESS}list(t){const i=this.openMap.get(t);return i instanceof u?[s.SUCCESS,i.list()]:[s.EBADF]}stat(t){const i=this.openMap.get(t);return i instanceof I?[s.SUCCESS,i.stat()]:[s.EBADF]}pathStat(t,i){const n=this.openMap.get(t);if(!(n instanceof u))return[s.EBADF];if(n.containsFile(i)){const r=n.fullPath(i),a=new I(this.fs[r],0).stat();return[s.SUCCESS,a]}else if(this.hasDir(n,i)){if(i===".")return[s.SUCCESS,new u(this.fs,"/").stat()];const r=`/${i}/`,a=Object.entries(this.fs).filter(([c])=>c.startsWith(r)),f=new u(Object.fromEntries(a),r).stat();return[s.SUCCESS,f]}else return[s.ENOTCAPABLE]}setFlags(t,i){const n=this.openMap.get(t);return n instanceof I?(n.setFlags(i),s.SUCCESS):s.EBADF}setSize(t,i){const n=this.openMap.get(t);return n instanceof I?(n.setSize(Number(i)),s.SUCCESS):s.EBADF}setAccessTime(t,i){const n=this.openMap.get(t);return n instanceof I?(n.setAccessTime(i),s.SUCCESS):s.EBADF}setModificationTime(t,i){const n=this.openMap.get(t);return n instanceof I?(n.setModificationTime(i),s.SUCCESS):s.EBADF}pathSetAccessTime(t,i,n){const r=this.openMap.get(t);if(!(r instanceof u))return s.EBADF;const a=r.get(i);if(!a)return s.ENOTCAPABLE;const f=new I(a,0);return f.setAccessTime(n),f.sync(),s.SUCCESS}pathSetModificationTime(t,i,n){const r=this.openMap.get(t);if(!(r instanceof u))return s.EBADF;const a=r.get(i);if(!a)return s.ENOTCAPABLE;const f=new I(a,0);return f.setModificationTime(n),f.sync(),s.SUCCESS}pathCreateDir(t,i){const n=this.openMap.get(t);if(!(n instanceof u))return s.EBADF;if(n.contains(i))return s.ENOTCAPABLE;const r=`${n.fullPath(i)}/.runno`;return this.fs[r]={path:r,timestamps:{access:new Date,modification:new Date,change:new Date},mode:"string",content:""},s.SUCCESS}exists(t){return this.openMap.has(t)}fileType(t){const i=this.openMap.get(t);return i?i instanceof I?D.REGULAR_FILE:D.DIRECTORY:D.UNKNOWN}fileFdflags(t){const i=this.openMap.get(t);return i instanceof I?i.fdflags:0}}class I{constructor(t,i){d(this,"file");d(this,"buffer");d(this,"_offset",BigInt(0));d(this,"isDirty",!1);d(this,"fdflags");d(this,"flagAppend");d(this,"flagDSync");d(this,"flagNonBlock");d(this,"flagRSync");d(this,"flagSync");if(this.file=t,this.file.mode==="string"){const n=new TextEncoder;this.buffer=n.encode(this.file.content)}else this.buffer=this.file.content;this.fdflags=i,this.flagAppend=!!(i&m.APPEND),this.flagDSync=!!(i&m.DSYNC),this.flagNonBlock=!!(i&m.NONBLOCK),this.flagRSync=!!(i&m.RSYNC),this.flagSync=!!(i&m.SYNC)}get offset(){return Number(this._offset)}read(t){const i=this.buffer.subarray(this.offset,this.offset+t);return this._offset+=BigInt(i.length),i}pread(t,i){return this.buffer.subarray(i,i+t)}write(t){if(this.isDirty=!0,this.flagAppend){const i=this.buffer.length;this.resize(i+t.byteLength),this.buffer.set(t,i)}else{const i=Math.max(this.offset+t.byteLength,this.buffer.byteLength);this.resize(i),this.buffer.set(t,this.offset),this._offset+=BigInt(t.byteLength)}(this.flagDSync||this.flagSync)&&this.sync()}pwrite(t,i){if(this.isDirty=!0,this.flagAppend){const n=this.buffer.length;this.resize(n+t.byteLength),this.buffer.set(t,n)}else{const n=Math.max(i+t.byteLength,this.buffer.byteLength);this.resize(n),this.buffer.set(t,i)}(this.flagDSync||this.flagSync)&&this.sync()}sync(){if(!this.isDirty)return;if(this.isDirty=!1,this.file.mode==="binary"){this.file.content=new Uint8Array(this.buffer);return}const t=new TextDecoder;this.file.content=t.decode(this.buffer)}seek(t,i){switch(i){case b.SET:this._offset=t;break;case b.CUR:this._offset+=t;break;case b.END:this._offset=BigInt(this.buffer.length)+t;break}return this._offset}tell(){return this._offset}stat(){return{path:this.file.path,timestamps:this.file.timestamps,type:D.REGULAR_FILE,byteLength:this.buffer.length}}setFlags(t){this.fdflags=t}setSize(t){this.resize(t)}setAccessTime(t){this.file.timestamps.access=t}setModificationTime(t){this.file.timestamps.modification=t}resize(t){if(t<=this.buffer.buffer.byteLength){this.buffer=new Uint8Array(this.buffer.buffer,0,t);return}let i;this.buffer.buffer.byteLength===0?i=new ArrayBuffer(t<1024?1024:t*2):t>this.buffer.buffer.byteLength*2?i=new ArrayBuffer(t*2):i=new ArrayBuffer(this.buffer.buffer.byteLength*2);const n=new Uint8Array(i,0,t);n.set(this.buffer),this.buffer=n}}function P(e,t){const i=t.replace(/[/\\-\\\\^$*+?.()|[\\]{}]/g,"\\\\$&"),n=new RegExp(`^${i}`);return e.replace(n,"")}class u{constructor(t,i){d(this,"dir");d(this,"prefix");this.dir=t,this.prefix=i}containsFile(t){for(const i of Object.keys(this.dir))if(P(i,this.prefix)===t)return!0;return!1}containsDirectory(t){for(const i of Object.keys(this.dir))if(P(i,this.prefix).startsWith(`${t}/`))return!0;return!1}contains(t){for(const i of Object.keys(this.dir)){const n=P(i,this.prefix);if(n===t||n.startsWith(`${t}/`))return!0}return!1}get(t){return this.dir[this.fullPath(t)]}fullPath(t){return`${this.prefix}${t}`}list(){const t=[],i=new Set;for(const n of Object.keys(this.dir)){const r=P(n,this.prefix);if(r.includes("/")){const a=r.split("/")[0];if(i.has(a))continue;i.add(a),t.push({name:a,type:D.DIRECTORY})}else t.push({name:r,type:D.REGULAR_FILE})}return t}stat(){return{path:this.prefix,timestamps:{access:new Date,modification:new Date,change:new Date},type:D.DIRECTORY,byteLength:0}}}let x=[];function y(e){x.push(e)}function rt(){const e=x;return x=[],e}class Y extends Error{}class Z extends Error{}class v{constructor(t){d(this,"instance");d(this,"module");d(this,"memory");d(this,"context");d(this,"drive");d(this,"hasBeenInitialized",!1);this.context=new X(t),this.drive=new nt(this.context.fs)}static async start(t,i={}){const n=new v(i),r=await WebAssembly.instantiateStreaming(t,n.getImportObject());return n.start(r)}static async initialize(t,i={}){const n=new v(i),r=await WebAssembly.instantiateStreaming(t,n.getImportObject());return n.initialize(r),r.instance.exports}getImportObject(){return{wasi_snapshot_preview1:this.getImports("preview1",this.context.debug),wasi_unstable:this.getImports("unstable",this.context.debug)}}start(t,i={}){if(this.hasBeenInitialized)throw new Z("This instance has already been initialized");if(this.hasBeenInitialized=!0,this.instance=t.instance,this.module=t.module,this.memory=i.memory??this.instance.exports.memory,"_initialize"in this.instance.exports)throw new Y("WebAssembly instance is a reactor and should be started with initialize.");if(!("_start"in this.instance.exports))throw new Y("WebAssembly instance doesn\'t export _start, it may not be WASI or may be a Reactor.");const n=this.instance.exports._start;try{n()}catch(r){if(r instanceof Q)return{exitCode:r.code,fs:this.drive.fs};if(r instanceof WebAssembly.RuntimeError)return{exitCode:134,fs:this.drive.fs};throw r}return{exitCode:0,fs:this.drive.fs}}initialize(t,i={}){if(this.hasBeenInitialized)throw new Z("This instance has already been initialized");if(this.hasBeenInitialized=!0,this.instance=t.instance,this.module=t.module,this.memory=i.memory??this.instance.exports.memory,"_start"in this.instance.exports)throw new Y("WebAssembly instance is a command and should be started with start.");if("_initialize"in this.instance.exports){const n=this.instance.exports._initialize;n()}}getImports(t,i){const n={args_get:this.args_get.bind(this),args_sizes_get:this.args_sizes_get.bind(this),clock_res_get:this.clock_res_get.bind(this),clock_time_get:this.clock_time_get.bind(this),environ_get:this.environ_get.bind(this),environ_sizes_get:this.environ_sizes_get.bind(this),proc_exit:this.proc_exit.bind(this),random_get:this.random_get.bind(this),sched_yield:this.sched_yield.bind(this),fd_advise:this.fd_advise.bind(this),fd_allocate:this.fd_allocate.bind(this),fd_close:this.fd_close.bind(this),fd_datasync:this.fd_datasync.bind(this),fd_fdstat_get:this.fd_fdstat_get.bind(this),fd_fdstat_set_flags:this.fd_fdstat_set_flags.bind(this),fd_fdstat_set_rights:this.fd_fdstat_set_rights.bind(this),fd_filestat_get:this.fd_filestat_get.bind(this),fd_filestat_set_size:this.fd_filestat_set_size.bind(this),fd_filestat_set_times:this.fd_filestat_set_times.bind(this),fd_pread:this.fd_pread.bind(this),fd_prestat_dir_name:this.fd_prestat_dir_name.bind(this),fd_prestat_get:this.fd_prestat_get.bind(this),fd_pwrite:this.fd_pwrite.bind(this),fd_read:this.fd_read.bind(this),fd_readdir:this.fd_readdir.bind(this),fd_renumber:this.fd_renumber.bind(this),fd_seek:this.fd_seek.bind(this),fd_sync:this.fd_sync.bind(this),fd_tell:this.fd_tell.bind(this),fd_write:this.fd_write.bind(this),path_filestat_get:this.path_filestat_get.bind(this),path_filestat_set_times:this.path_filestat_set_times.bind(this),path_open:this.path_open.bind(this),path_rename:this.path_rename.bind(this),path_unlink_file:this.path_unlink_file.bind(this),path_create_directory:this.path_create_directory.bind(this),path_link:this.path_link.bind(this),path_readlink:this.path_readlink.bind(this),path_remove_directory:this.path_remove_directory.bind(this),path_symlink:this.path_symlink.bind(this),poll_oneoff:this.poll_oneoff.bind(this),proc_raise:this.proc_raise.bind(this),sock_accept:this.sock_accept.bind(this),sock_recv:this.sock_recv.bind(this),sock_send:this.sock_send.bind(this),sock_shutdown:this.sock_shutdown.bind(this),sock_open:this.sock_open.bind(this),sock_listen:this.sock_listen.bind(this),sock_connect:this.sock_connect.bind(this),sock_setsockopt:this.sock_setsockopt.bind(this),sock_bind:this.sock_bind.bind(this),sock_getlocaladdr:this.sock_getlocaladdr.bind(this),sock_getpeeraddr:this.sock_getpeeraddr.bind(this),sock_getaddrinfo:this.sock_getaddrinfo.bind(this)};t==="unstable"&&(n.path_filestat_get=this.unstable_path_filestat_get.bind(this),n.fd_filestat_get=this.unstable_fd_filestat_get.bind(this),n.fd_seek=this.unstable_fd_seek.bind(this));for(const[r,a]of Object.entries(n))n[r]=function(){let f=a.apply(this,arguments);if(i){const c=rt();f=i(r,[...arguments],f,c)??f}return f};return n}get envArray(){return Object.entries(this.context.env).map(([t,i])=>`${t}=${i}`)}args_get(t,i){const n=new DataView(this.memory.buffer);for(const r of this.context.args){n.setUint32(t,i,!0),t+=4;const a=new TextEncoder().encode(`${r}\\0`);new Uint8Array(this.memory.buffer,i,a.byteLength).set(a),i+=a.byteLength}return s.SUCCESS}args_sizes_get(t,i){const n=this.context.args,r=n.reduce((f,c)=>f+new TextEncoder().encode(`${c}\\0`).byteLength,0),a=new DataView(this.memory.buffer);return a.setUint32(t,n.length,!0),a.setUint32(i,r,!0),s.SUCCESS}clock_res_get(t,i){switch(t){case C.REALTIME:case C.MONOTONIC:case C.PROCESS_CPUTIME_ID:case C.THREAD_CPUTIME_ID:return new DataView(this.memory.buffer).setBigUint64(i,BigInt(1e6),!0),s.SUCCESS}return s.EINVAL}clock_time_get(t,i,n){switch(t){case C.REALTIME:case C.MONOTONIC:case C.PROCESS_CPUTIME_ID:case C.THREAD_CPUTIME_ID:return new DataView(this.memory.buffer).setBigUint64(n,w(new Date),!0),s.SUCCESS}return s.EINVAL}environ_get(t,i){const n=new DataView(this.memory.buffer);for(const r of this.envArray){n.setUint32(t,i,!0),t+=4;const a=new TextEncoder().encode(`${r}\\0`);new Uint8Array(this.memory.buffer,i,a.byteLength).set(a),i+=a.byteLength}return s.SUCCESS}environ_sizes_get(t,i){const n=this.envArray.reduce((a,f)=>a+new TextEncoder().encode(`${f}\\0`).byteLength,0),r=new DataView(this.memory.buffer);return r.setUint32(t,this.envArray.length,!0),r.setUint32(i,n,!0),s.SUCCESS}proc_exit(t){throw new Q(t)}random_get(t,i){const n=new Uint8Array(this.memory.buffer,t,i);return globalThis.crypto.getRandomValues(n),s.SUCCESS}sched_yield(){return s.SUCCESS}fd_read(t,i,n,r){if(t===1||t===2)return s.ENOTSUP;const a=new DataView(this.memory.buffer),f=k(a,i,n),c=new TextEncoder;let o=0,E=s.SUCCESS;for(const h of f){let S;if(t===0){const T=this.context.stdin(h.byteLength);if(!T)break;S=c.encode(T)}else{const[T,p]=this.drive.read(t,h.byteLength);if(T){E=T;break}else S=p}const g=Math.min(h.byteLength,S.byteLength);h.set(S.subarray(0,g)),o+=g}return y({bytesRead:o}),a.setUint32(r,o,!0),E}fd_write(t,i,n,r){if(t===0)return s.ENOTSUP;const a=new DataView(this.memory.buffer),f=k(a,i,n),c=new TextDecoder;let o=0,E=s.SUCCESS;for(const h of f)if(h.byteLength!==0){if(t===1||t===2){const S=t===1?this.context.stdout:this.context.stderr,g=c.decode(h);S(g),y({output:g})}else if(E=this.drive.write(t,h),E!=s.SUCCESS)break;o+=h.byteLength}return a.setUint32(r,o,!0),E}fd_advise(){return s.SUCCESS}fd_allocate(t,i,n){return this.drive.pwrite(t,new Uint8Array(Number(n)),Number(i))}fd_close(t){return this.drive.close(t)}fd_datasync(t){return this.drive.sync(t)}fd_fdstat_get(t,i){if(t<3){let c;if(this.context.isTTY){const E=V^_.FD_SEEK^_.FD_TELL;c=H(D.CHARACTER_DEVICE,0,E)}else c=H(D.CHARACTER_DEVICE,0);return new Uint8Array(this.memory.buffer,i,c.byteLength).set(c),s.SUCCESS}if(!this.drive.exists(t))return s.EBADF;const n=this.drive.fileType(t),r=this.drive.fileFdflags(t),a=H(n,r);return new Uint8Array(this.memory.buffer,i,a.byteLength).set(a),s.SUCCESS}fd_fdstat_set_flags(t,i){return this.drive.setFlags(t,i)}fd_fdstat_set_rights(){return s.SUCCESS}fd_filestat_get(t,i){return this.shared_fd_filestat_get(t,i,"preview1")}unstable_fd_filestat_get(t,i){return this.shared_fd_filestat_get(t,i,"unstable")}shared_fd_filestat_get(t,i,n){const r=n==="unstable"?q:J;if(t<3){let E;switch(t){case 0:E="/dev/stdin";break;case 1:E="/dev/stdout";break;case 2:E="/dev/stderr";break;default:E="/dev/undefined";break}const h=r({path:E,byteLength:0,timestamps:{access:new Date,modification:new Date,change:new Date},type:D.CHARACTER_DEVICE});return new Uint8Array(this.memory.buffer,i,h.byteLength).set(h),s.SUCCESS}const[a,f]=this.drive.stat(t);if(a!=s.SUCCESS)return a;y({resolvedPath:f.path,stat:f});const c=r(f);return new Uint8Array(this.memory.buffer,i,c.byteLength).set(c),s.SUCCESS}fd_filestat_set_size(t,i){return this.drive.setSize(t,i)}fd_filestat_set_times(t,i,n,r){let a=null;r&N.ATIM&&(a=l(i)),r&N.ATIM_NOW&&(a=new Date);let f=null;if(r&N.MTIM&&(f=l(n)),r&N.MTIM_NOW&&(f=new Date),a){const c=this.drive.setAccessTime(t,a);if(c!=s.SUCCESS)return c}if(f){const c=this.drive.setModificationTime(t,f);if(c!=s.SUCCESS)return c}return s.SUCCESS}fd_pread(t,i,n,r,a){if(t===1||t===2)return s.ENOTSUP;if(t===0)return this.fd_read(t,i,n,a);const f=new DataView(this.memory.buffer),c=k(f,i,n);let o=0,E=s.SUCCESS;for(const h of c){const[S,g]=this.drive.pread(t,h.byteLength,Number(r)+o);if(S!==s.SUCCESS){E=S;break}const T=Math.min(h.byteLength,g.byteLength);h.set(g.subarray(0,T)),o+=T}return f.setUint32(a,o,!0),E}fd_prestat_dir_name(t,i,n){if(t!==3)return s.EBADF;const r=new TextEncoder().encode("/");return new Uint8Array(this.memory.buffer,i,n).set(r.subarray(0,n)),s.SUCCESS}fd_prestat_get(t,i){if(t!==3)return s.EBADF;const n=new TextEncoder().encode("."),r=new DataView(this.memory.buffer,i);return r.setUint8(0,G.DIR),r.setUint32(4,n.byteLength,!0),s.SUCCESS}fd_pwrite(t,i,n,r,a){if(t===0)return s.ENOTSUP;if(t===1||t===2)return this.fd_write(t,i,n,a);const f=new DataView(this.memory.buffer),c=k(f,i,n);let o=0,E=s.SUCCESS;for(const h of c)if(h.byteLength!==0){if(E=this.drive.pwrite(t,h,Number(r)),E!=s.SUCCESS)break;o+=h.byteLength}return f.setUint32(a,o,!0),E}fd_readdir(t,i,n,r,a){const[f,c]=this.drive.list(t);if(f!=s.SUCCESS)return f;let o=[],E=0;for(const{name:U,type:F}of c){const K=at(U,F,E);o.push(K),E++}o=o.slice(Number(r));const h=o.reduce((U,F)=>U+F.byteLength,0),S=new Uint8Array(h);let g=0;for(const U of o)S.set(U,g),g+=U.byteLength;const T=new Uint8Array(this.memory.buffer,i,n),p=S.subarray(0,n);return T.set(p),new DataView(this.memory.buffer).setUint32(a,p.byteLength,!0),s.SUCCESS}fd_renumber(t,i){return this.drive.renumber(t,i)}fd_seek(t,i,n,r){const[a,f]=this.drive.seek(t,i,n);return a!==s.SUCCESS||(y({newOffset:f.toString()}),new DataView(this.memory.buffer).setBigUint64(r,f,!0)),a}unstable_fd_seek(t,i,n,r){const a=ot[n];return this.fd_seek(t,i,a,r)}fd_sync(t){return this.drive.sync(t)}fd_tell(t,i){const[n,r]=this.drive.tell(t);return n!==s.SUCCESS||new DataView(this.memory.buffer).setBigUint64(i,r,!0),n}path_filestat_get(t,i,n,r,a){return this.shared_path_filestat_get(t,i,n,r,a,"preview1")}unstable_path_filestat_get(t,i,n,r,a){return this.shared_path_filestat_get(t,i,n,r,a,"unstable")}shared_path_filestat_get(t,i,n,r,a,f){const c=f==="unstable"?q:J,o=new TextDecoder().decode(new Uint8Array(this.memory.buffer,n,r));y({path:o});const[E,h]=this.drive.pathStat(t,o);if(E!=s.SUCCESS)return E;const S=c(h);return new Uint8Array(this.memory.buffer,a,S.byteLength).set(S),E}path_filestat_set_times(t,i,n,r,a,f,c){let o=null;c&N.ATIM&&(o=l(a)),c&N.ATIM_NOW&&(o=new Date);let E=null;c&N.MTIM&&(E=l(f)),c&N.MTIM_NOW&&(E=new Date);const h=new TextDecoder().decode(new Uint8Array(this.memory.buffer,n,r));if(o){const S=this.drive.pathSetAccessTime(t,h,o);if(S!=s.SUCCESS)return S}if(E){const S=this.drive.pathSetModificationTime(t,h,E);if(S!=s.SUCCESS)return S}return s.SUCCESS}path_open(t,i,n,r,a,f,c,o,E){const h=new DataView(this.memory.buffer),S=B(this.memory,n,r),g=!!(a&O.CREAT),T=!!(a&O.DIRECTORY),p=!!(a&O.EXCL),et=!!(a&O.TRUNC),U=!!(o&m.APPEND),F=!!(o&m.DSYNC),K=!!(o&m.NONBLOCK),dt=!!(o&m.RSYNC),ut=!!(o&m.SYNC);y({path:S,openFlags:{createFileIfNone:g,failIfNotDir:T,failIfFileExists:p,truncateFile:et},fileDescriptorFlags:{flagAppend:U,flagDSync:F,flagNonBlock:K,flagRSync:dt,flagSync:ut}});const[z,gt]=this.drive.open(t,S,a,o);return z||(h.setUint32(E,gt,!0),z)}path_rename(t,i,n,r,a,f){const c=B(this.memory,i,n),o=B(this.memory,a,f);return y({oldPath:c,newPath:o}),this.drive.rename(t,c,r,o)}path_unlink_file(t,i,n){const r=B(this.memory,i,n);return y({path:r}),this.drive.unlink(t,r)}poll_oneoff(t,i,n,r){for(let f=0;f<n;f++){const c=new Uint8Array(this.memory.buffer,t+f*$,$),o=st(c),E=new Uint8Array(this.memory.buffer,i+f*j,j);let h=0,S=s.SUCCESS;switch(o.type){case A.CLOCK:for(;new Date<o.timeout;);E.set(ft(o.userdata,s.SUCCESS));break;case A.FD_READ:if(o.fd<3)o.fd===0?(S=s.SUCCESS,h=32):S=s.EBADF;else{const[g,T]=this.drive.stat(o.fd);S=g,h=T?T.byteLength:0}E.set(tt(o.userdata,S,A.FD_READ,BigInt(h)));break;case A.FD_WRITE:if(h=0,S=s.SUCCESS,o.fd<3)o.fd===0?S=s.EBADF:(S=s.SUCCESS,h=1024);else{const[g,T]=this.drive.stat(o.fd);S=g,h=T?T.byteLength:0}E.set(tt(o.userdata,S,A.FD_READ,BigInt(h)));break}}return new DataView(this.memory.buffer,r,4).setUint32(0,n,!0),s.SUCCESS}path_create_directory(t,i,n){const r=B(this.memory,i,n);return this.drive.pathCreateDir(t,r)}path_link(){return s.ENOSYS}path_readlink(){return s.ENOSYS}path_remove_directory(){return s.ENOSYS}path_symlink(){return s.ENOSYS}proc_raise(){return s.ENOSYS}sock_accept(){return s.ENOSYS}sock_recv(){return s.ENOSYS}sock_send(){return s.ENOSYS}sock_shutdown(){return s.ENOSYS}sock_open(){return s.ENOSYS}sock_listen(){return s.ENOSYS}sock_connect(){return s.ENOSYS}sock_setsockopt(){return s.ENOSYS}sock_bind(){return s.ENOSYS}sock_getlocaladdr(){return s.ENOSYS}sock_getpeeraddr(){return s.ENOSYS}sock_getaddrinfo(){return s.ENOSYS}}const V=_.FD_DATASYNC|_.FD_READ|_.FD_SEEK|_.FD_FDSTAT_SET_FLAGS|_.FD_SYNC|_.FD_TELL|_.FD_WRITE|_.FD_ADVISE|_.FD_ALLOCATE|_.PATH_CREATE_DIRECTORY|_.PATH_CREATE_FILE|_.PATH_LINK_SOURCE|_.PATH_LINK_TARGET|_.PATH_OPEN|_.FD_READDIR|_.PATH_READLINK|_.PATH_RENAME_SOURCE|_.PATH_RENAME_TARGET|_.PATH_FILESTAT_GET|_.PATH_FILESTAT_SET_SIZE|_.PATH_FILESTAT_SET_TIMES|_.FD_FILESTAT_GET|_.FD_FILESTAT_SET_SIZE|_.FD_FILESTAT_SET_TIMES|_.PATH_SYMLINK|_.PATH_REMOVE_DIRECTORY|_.PATH_UNLINK_FILE|_.POLL_FD_READWRITE|_.SOCK_SHUTDOWN|_.SOCK_ACCEPT;class Q extends Error{constructor(i){super();d(this,"code");this.code=i}}function B(e,t,i){return new TextDecoder().decode(new Uint8Array(e.buffer,t,i))}function k(e,t,i){let n=Array(i);for(let r=0;r<i;r++){const a=e.getUint32(t,!0);t+=4;const f=e.getUint32(t,!0);t+=4,n[r]=new Uint8Array(e.buffer,a,f)}return n}function st(e){const t=new Uint8Array(8);t.set(e.subarray(0,8));const i=e[8],n=new DataView(e.buffer,e.byteOffset+9);switch(i){case A.FD_READ:case A.FD_WRITE:return{userdata:t,type:i,fd:n.getUint32(0,!0)};case A.CLOCK:const r=n.getUint16(24,!0),a=w(new Date),f=n.getBigUint64(8,!0),c=n.getBigUint64(16,!0),o=r&it.SUBSCRIPTION_CLOCK_ABSTIME?f:a+f;return{userdata:t,type:i,id:n.getUint32(0,!0),timeout:l(o),precision:l(o+c)}}}function J(e){const t=new Uint8Array(W),i=new DataView(t.buffer);return i.setBigUint64(0,BigInt(0),!0),i.setBigUint64(8,BigInt(R(e.path)),!0),i.setUint8(16,e.type),i.setBigUint64(24,BigInt(1),!0),i.setBigUint64(32,BigInt(e.byteLength),!0),i.setBigUint64(40,w(e.timestamps.access),!0),i.setBigUint64(48,w(e.timestamps.modification),!0),i.setBigUint64(56,w(e.timestamps.change),!0),t}function q(e){const t=new Uint8Array(W),i=new DataView(t.buffer);return i.setBigUint64(0,BigInt(0),!0),i.setBigUint64(8,BigInt(R(e.path)),!0),i.setUint8(16,e.type),i.setUint32(20,1,!0),i.setBigUint64(24,BigInt(e.byteLength),!0),i.setBigUint64(32,w(e.timestamps.access),!0),i.setBigUint64(40,w(e.timestamps.modification),!0),i.setBigUint64(48,w(e.timestamps.change),!0),t}function H(e,t,i){const n=i??V,r=i??V,a=new Uint8Array(24),f=new DataView(a.buffer,0,24);return f.setUint8(0,e),f.setUint32(2,t,!0),f.setBigUint64(8,n,!0),f.setBigUint64(16,r,!0),a}function at(e,t,i){const n=new TextEncoder().encode(e),r=24+n.byteLength,a=new Uint8Array(r),f=new DataView(a.buffer);return f.setBigUint64(0,BigInt(i+1),!0),f.setBigUint64(8,BigInt(R(e)),!0),f.setUint32(16,n.length,!0),f.setUint8(20,t),a.set(n,24),a}function ft(e,t){const i=new Uint8Array(32);i.set(e,0);const n=new DataView(i.buffer);return n.setUint16(8,t,!0),n.setUint16(10,A.CLOCK,!0),i}function tt(e,t,i,n){const r=new Uint8Array(32);r.set(e,0);const a=new DataView(r.buffer);return a.setUint16(8,t,!0),a.setUint16(10,i,!0),a.setBigUint64(16,n,!0),r}function R(e,t=0){let i=3735928559^t,n=1103547991^t;for(let r=0,a;r<e.length;r++)a=e.charCodeAt(r),i=Math.imul(i^a,2654435761),n=Math.imul(n^a,1597334677);return i=Math.imul(i^i>>>16,2246822507)^Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507)^Math.imul(i^i>>>13,3266489909),4294967296*(2097151&n)+(i>>>0)}function w(e){return BigInt(e.getTime())*BigInt(1e6)}function l(e){return new Date(Number(e/BigInt(1e6)))}const ot={[M.CUR]:b.CUR,[M.END]:b.END,[M.SET]:b.SET};onmessage=async e=>{const t=e.data;switch(t.type){case"start":try{const i=await ct(t.binaryURL,t.stdinBuffer,t);L({target:"host",type:"result",result:i})}catch(i){let n;i instanceof Error?n={message:i.message,type:i.constructor.name}:n={message:`unknown error - ${i}`,type:"Unknown"},L({target:"host",type:"crash",error:n})}break}};function L(e){postMessage(e)}async function ct(e,t,i){return v.start(fetch(e),new X({...i,stdout:Et,stderr:ht,stdin:n=>_t(n,t),debug:St}))}function Et(e){L({target:"host",type:"stdout",text:e})}function ht(e){L({target:"host",type:"stderr",text:e})}function St(e,t,i,n){return n=JSON.parse(JSON.stringify(n)),L({target:"host",type:"debug",name:e,args:t,ret:i,data:n}),i}function _t(e,t){Atomics.wait(new Int32Array(t),0,0);const i=new DataView(t),n=i.getInt32(0);if(n<0)return i.setInt32(0,0),null;const r=new Uint8Array(t,4,n),a=new TextDecoder().decode(r.slice(0,e)),f=r.slice(e,r.length);return i.setInt32(0,f.byteLength),r.set(f),a}})();\n', Ke = typeof self < "u" && self.Blob && new Blob([yt], { type: "text/javascript;charset=utf-8" });
function nn(t) {
  let n;
  try {
    if (n = Ke && (self.URL || self.webkitURL).createObjectURL(Ke), !n) throw "";
    const e = new Worker(n, {
      name: t?.name
    });
    return e.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(n);
    }), e;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(yt),
      {
        name: t?.name
      }
    );
  } finally {
    n && (self.URL || self.webkitURL).revokeObjectURL(n);
  }
}
function sn(t, n) {
  t.postMessage(n);
}
class rn extends Error {
}
class Dt {
  constructor(n, e) {
    te(this, "binaryURL"), te(this, "stdinBuffer", new SharedArrayBuffer(8 * 1024)), te(this, "context"), te(this, "result"), te(this, "worker"), te(this, "reject"), this.binaryURL = n, this.context = e;
  }
  async start() {
    if (this.result)
      throw new Error("WASIWorker Host can only be started once");
    return this.result = new Promise((n, e) => {
      this.reject = e, this.worker = new nn(), this.worker.addEventListener("message", (i) => {
        var r, s, c, f, l, a;
        const o = i.data;
        switch (o.type) {
          case "stdout":
            (s = (r = this.context).stdout) == null || s.call(r, o.text);
            break;
          case "stderr":
            (f = (c = this.context).stderr) == null || f.call(c, o.text);
            break;
          case "debug":
            (a = (l = this.context).debug) == null || a.call(l, o.name, o.args, o.ret, o.data);
            break;
          case "result":
            n(o.result);
            break;
          case "crash":
            e(o.error);
            break;
        }
      }), sn(this.worker, {
        target: "client",
        type: "start",
        binaryURL: this.binaryURL,
        stdinBuffer: this.stdinBuffer,
        // Unfortunately can't just splat these because it includes types
        // that can't be sent as a message.
        args: this.context.args,
        env: this.context.env,
        fs: this.context.fs,
        isTTY: this.context.isTTY
      });
    }).then((n) => {
      var e;
      return (e = this.worker) == null || e.terminate(), n;
    }), this.result;
  }
  kill() {
    var n;
    if (!this.worker)
      throw new Error("WASIWorker has not started");
    this.worker.terminate(), (n = this.reject) == null || n.call(this, new rn("WASI Worker was killed"));
  }
  async pushStdin(n) {
    const e = new DataView(this.stdinBuffer);
    for (; e.getInt32(0) !== 0; )
      await new Promise((r) => setTimeout(r, 0));
    const i = new TextEncoder().encode(n);
    new Uint8Array(this.stdinBuffer, 4).set(i), e.setInt32(0, i.byteLength), Atomics.notify(new Int32Array(this.stdinBuffer), 0);
  }
  async pushEOF() {
    const n = new DataView(this.stdinBuffer);
    for (; n.getInt32(0) !== 0; )
      await new Promise((e) => setTimeout(e, 0));
    n.setInt32(0, -1), Atomics.notify(new Int32Array(this.stdinBuffer), 0);
  }
}
class an {
  entry;
  constructor(n) {
    this.entry = n;
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  async next() {
    const n = await this.entry.readNextContentChunk();
    return n !== null ? { done: !1, value: n } : { done: !0, value: null };
  }
}
var R;
(function(t) {
  t.SECTOR_SIZE = 512, t.OCTAL_RADIX = 8, t.USTAR_TAG = "ustar", t.USTAR_INDICATOR_VALUE = `${t.USTAR_TAG}\0`, t.GNU_INDICATOR_VALUE = `${t.USTAR_TAG} `, t.USTAR_VERSION_VALUE = "00", t.HEADER_SIZE = t.SECTOR_SIZE, t.FILE_MODE_DEFAULT = 511, t.TERMINAL_PADDING_SIZE = t.SECTOR_SIZE * 2, t.PAX_HEADER_PREFIX = "PaxHeader", t.GNU_LONG_LINK_FILE_NAME = "././@LongLink";
})(R || (R = {}));
var g;
(function(t) {
  function n(u) {
    return typeof u == "number" && !Number.isNaN(u);
  }
  t.isNumber = n;
  function e(u) {
    return typeof u == "string";
  }
  t.isString = e;
  function i(u) {
    return typeof u > "u";
  }
  t.isUndefined = i;
  function r(u) {
    return typeof u == "object" && u !== null;
  }
  t.isObject = r;
  function s(u) {
    return !i(u);
  }
  t.isDefined = s;
  function c(u) {
    return e(u) && u.length > 0;
  }
  t.isPopulatedString = c;
  function f(u) {
    return !!(u && u instanceof Uint8Array);
  }
  t.isUint8Array = f;
  function l(u) {
    return f(u) ? u.byteLength : 0;
  }
  t.sizeofUint8Array = l;
  function a(u) {
    return c(u) ? new TextEncoder().encode(u) : new Uint8Array(0);
  }
  t.encodeString = a;
  function o(u) {
    return f(u) ? new TextDecoder().decode(u) : "";
  }
  t.decodeString = o;
  function _(u) {
    return f(u) ? u.reduce((P, v) => P + v, 0) : 0;
  }
  t.generateChecksum = _;
  function m(u, P, v) {
    return Math.max(P, Math.min(u, v));
  }
  t.clamp = m;
  function h(u, P) {
    return Math.min(P, d(u));
  }
  t.advanceSectorOffset = h;
  function d(u) {
    return (1 + Math.floor(u / R.SECTOR_SIZE)) * R.SECTOR_SIZE;
  }
  t.advanceSectorOffsetUnclamped = d;
  function C(u) {
    return Math.ceil(u / R.SECTOR_SIZE) * R.SECTOR_SIZE;
  }
  t.roundUpSectorOffset = C;
  function I(u) {
    return C(u) - u;
  }
  t.getSectorOffsetDelta = I;
  function T(u) {
    return b(u, R.OCTAL_RADIX);
  }
  t.parseIntOctal = T;
  function O(u) {
    return Math.floor(b(u) / 1e3);
  }
  t.dateTimeToUstar = O;
  function N(u) {
    return Math.floor(b(u)) * 1e3;
  }
  t.ustarTimeToDate = N;
  function E(u) {
    return N(O(u));
  }
  t.sanitizeDateTimeAsUstar = E;
  function y() {
    return E(Date.now());
  }
  t.getUstarTimestamp = y;
  function B(u) {
    return Math.floor(u * 1e3);
  }
  t.paxTimeToDate = B;
  function S(u) {
    return Math.floor(u);
  }
  t.paxTimeToUstar = S;
  function L(u) {
    return f(u) ? Array.from(u).map((P) => P.toString(16).padStart(2, "0").toUpperCase()).join(" ") : "";
  }
  t.getDebugHexString = L;
  function w(u) {
    return {
      byteLength: u?.byteLength ?? 0,
      content: t.getDebugHexString(u)
    };
  }
  t.getDebugBufferJson = w;
  function A(u) {
    const v = /^([^\0]*)[\0]*$/.exec(u);
    return v ? v[1] : u;
  }
  t.removeTrailingZeros = A;
  function b(u, P = 10, v = 0) {
    if (n(u))
      return Math.floor(u);
    const W = parseInt(u, P);
    return n(W) ? W : v;
  }
  t.parseIntSafe = b;
  function Y(u, P = 0) {
    if (n(u))
      return u;
    const v = parseFloat(u);
    return n(v) ? v : P;
  }
  t.parseFloatSafe = Y;
  function he(u, P, v) {
    if (!f(u))
      return new Uint8Array(0);
    const W = u.slice(P, v), se = Array.from(W);
    return Uint8Array.from(se);
  }
  t.cloneUint8Array = he;
  function ee(u, P) {
    if (!f(P))
      return u;
    if (!f(u))
      return P;
    const v = u.byteLength, W = P.byteLength, se = new Uint8Array(v + W);
    return v > 0 && se.set(u, 0), W > 0 && se.set(P, v), se;
  }
  t.concatUint8Arrays = ee;
})(g || (g = {}));
var M;
(function(t) {
  t.ASCII = "ASCII", t.ASCII_PADDED_END = "ASCII_PADDED_END", t.INTEGER_OCTAL = "INTEGER_OCTAL", t.INTEGER_OCTAL_TIMESTAMP = "INTEGER_OCTAL_TIMESTAMP";
})(M || (M = {}));
var Le;
(function(t) {
  function n(h, d) {
    return g.parseIntSafe(h).toString(R.OCTAL_RADIX).padStart(d, "0").substring(0, d);
  }
  function e(h, d, C) {
    const I = Math.max(0, d - 1 - C.length), T = n(h, I) + C;
    return g.encodeString(T);
  }
  function i(h, d, C) {
    return h.slice(C, C + d);
  }
  function r(h, d) {
    return g.encodeString(String(h).substring(0, d));
  }
  function s(h, d, C) {
    const I = i(h, d, C);
    return g.decodeString(I);
  }
  function c(h, d) {
    return h = String(h), h.length > d ? g.encodeString(h.substring(0, d - 1) + "\0") : g.encodeString(h.padEnd(d, "\0"));
  }
  function f(h, d, C) {
    const I = i(h, d, C);
    return g.removeTrailingZeros(g.decodeString(I));
  }
  function l(h, d) {
    return e(h, d, " ");
  }
  function a(h, d, C) {
    const I = i(h, d, C);
    return g.parseIntSafe(g.decodeString(I).trim(), R.OCTAL_RADIX);
  }
  function o(h, d) {
    return e(g.dateTimeToUstar(h), d, "");
  }
  function _(h, d, C) {
    return g.ustarTimeToDate(a(h, d, C));
  }
  t.ASCII = Object.freeze({
    serialize: r,
    deserialize: s
  }), t.ASCII_PADDED_END = Object.freeze({
    serialize: c,
    deserialize: f
  }), t.INTEGER_OCTAL = Object.freeze({
    serialize: l,
    deserialize: a
  }), t.INTEGER_OCTAL_TIMESTAMP = Object.freeze({
    serialize: o,
    deserialize: _
  });
  function m(h) {
    switch (h) {
      case M.ASCII:
        return t.ASCII;
      case M.ASCII_PADDED_END:
        return t.ASCII_PADDED_END;
      case M.INTEGER_OCTAL:
        return t.INTEGER_OCTAL;
      case M.INTEGER_OCTAL_TIMESTAMP:
        return t.INTEGER_OCTAL_TIMESTAMP;
      default:
        return;
    }
  }
  t.from = m;
})(Le || (Le = {}));
class p {
  name;
  offset;
  size;
  type;
  constantValue;
  transform;
  constructor(n) {
    this.name = n.name, this.offset = n.offset, this.size = n.size, this.type = n.type, this.constantValue = n.constantValue || void 0, this.transform = Le.from(this.type);
  }
  static frozen(n) {
    return Object.freeze(new p(n));
  }
  // =====================================================================
  // Legacy Fields
  // =====================================================================
  static fileName = p.frozen({
    name: "fileName",
    offset: 0,
    size: 100,
    type: M.ASCII_PADDED_END
  });
  static fileMode = p.frozen({
    name: "fileMode",
    offset: 100,
    size: 8,
    type: M.INTEGER_OCTAL
  });
  static ownerUserId = p.frozen({
    name: "ownerUserId",
    offset: 108,
    size: 8,
    type: M.INTEGER_OCTAL
  });
  static groupUserId = p.frozen({
    name: "groupUserId",
    offset: 116,
    size: 8,
    type: M.INTEGER_OCTAL
  });
  static fileSize = p.frozen({
    name: "fileSize",
    offset: 124,
    size: 12,
    type: M.INTEGER_OCTAL
  });
  static lastModified = p.frozen({
    name: "lastModified",
    offset: 136,
    size: 12,
    type: M.INTEGER_OCTAL_TIMESTAMP
  });
  static headerChecksum = p.frozen({
    name: "headerChecksum",
    offset: 148,
    size: 8,
    type: M.INTEGER_OCTAL
  });
  static typeFlag = p.frozen({
    name: "typeFlag",
    offset: 156,
    size: 1,
    type: M.ASCII
  });
  static linkedFileName = p.frozen({
    name: "linkedFileName",
    offset: 157,
    size: 100,
    type: M.ASCII_PADDED_END
  });
  // =====================================================================
  // USTAR Fields
  // =====================================================================
  static ustarIndicator = p.frozen({
    name: "ustarIndicator",
    offset: 257,
    size: 6,
    type: M.ASCII,
    constantValue: R.USTAR_INDICATOR_VALUE
  });
  static ustarVersion = p.frozen({
    name: "ustarVersion",
    offset: 263,
    size: 2,
    type: M.ASCII,
    constantValue: R.USTAR_VERSION_VALUE
  });
  static ownerUserName = p.frozen({
    name: "ownerUserName",
    offset: 265,
    size: 32,
    type: M.ASCII_PADDED_END
  });
  static ownerGroupName = p.frozen({
    name: "ownerGroupName",
    offset: 297,
    size: 32,
    type: M.ASCII_PADDED_END
  });
  static deviceMajorNumber = p.frozen({
    name: "deviceMajorNumber",
    offset: 329,
    size: 8,
    type: M.ASCII_PADDED_END
  });
  static deviceMinorNumber = p.frozen({
    name: "deviceMinorNumber",
    offset: 337,
    size: 8,
    type: M.ASCII_PADDED_END
  });
  static fileNamePrefix = p.frozen({
    name: "fileNamePrefix",
    offset: 345,
    size: 155,
    type: M.ASCII_PADDED_END
  });
  static all() {
    return [
      p.fileName,
      p.fileMode,
      p.ownerUserId,
      p.groupUserId,
      p.fileSize,
      p.lastModified,
      p.headerChecksum,
      p.typeFlag,
      p.linkedFileName,
      p.ustarIndicator,
      p.ustarVersion,
      p.ownerUserName,
      p.ownerGroupName,
      p.deviceMajorNumber,
      p.deviceMinorNumber,
      p.fileNamePrefix
    ];
  }
  static checksumSet() {
    return p.all().filter((n) => n !== p.headerChecksum);
  }
  // =====================================================================
  // Instance Methods
  // =====================================================================
  /**
   * Shorthand for padding the output of `slice` into `decodeString`.
   */
  sliceString(n, e) {
    return g.decodeString(this.slice(n, e));
  }
  /**
   * @param input - a buffer of one or more complete tar sectors
   * @param offset - the offset to slice from (must be a multiple of `SECTOR_SIZE`)
   * @returns the slice of the given input Uint8Array that this field resides in.
   */
  slice(n, e = 0) {
    if (!g.isUint8Array(n))
      return new Uint8Array(0);
    const i = e + this.offset, r = i + this.size;
    return n.slice(i, r);
  }
  /**
   * @param input - a buffer of one or more complete tar sectors
   * @returns The value parsed from the input based on this field's transform type,
   * or `undefined` on error.
   */
  deserialize(n, e = 0) {
    if (g.isUint8Array(n))
      return this.transform.deserialize(n, this.size, e);
  }
  /**
   * @param input - the value to be serialized, based on this field's transform type.
   * @returns the serialized value as a Uint8Array
   */
  serialize(n) {
    const e = new Uint8Array(this.size), i = this.transform.serialize(n, this.size);
    return e.set(i, 0), e;
  }
  /**
   * Runs `deserialize()` while also taking this field's offset into account.
   */
  readFrom(n, e) {
    return this.deserialize(n, e + this.offset);
  }
  /**
   * Serialize the given value and set the output bytes in the given output buffer.
   * @param output - the output buffer to be written to
   * @param headerOffset - the offset of the header in the output buffer to insert the update.
   * 		Note that this field's offset will be added to the header offset when inserting.
   * @param value - the value to be serialized
   * @returns true if the buffer was updated
   */
  writeTo(n, e, i) {
    e = Math.max(e, 0);
    const r = this.serialize(i), s = r.byteLength, c = e + this.offset;
    return s > 0 && g.isUint8Array(n) && n.byteLength >= c + s ? (n.set(r, c), !0) : !1;
  }
  /**
   * Calculates the checksum value for this field in the given input buffer, at the given offset.
   * All field checksum values are aggregated together to form the main header checksum entry.
   * @param input - the input buffer to extract a field checksum from
   * @param offset - the offset of the header in the buffer (will be combined with this field's offset)
   * @returns the checksum value for this specific field
   */
  calculateChecksum(n, e = 0) {
    let i = 0;
    if (!g.isUint8Array(n))
      return i;
    const r = e + this.offset, s = r + this.size;
    for (let c = r; c < s; c++)
      i += n[c];
    return i;
  }
}
var U;
(function(t) {
  t.ACCESS_TIME = "atime", t.CHARSET = "charset", t.COMMENT = "comment", t.GROUP_ID = "gid", t.GROUP_NAME = "gname", t.HDR_CHARSET = "hdrcharset", t.LINK_PATH = "linkpath", t.MODIFICATION_TIME = "mtime", t.PATH = "path", t.SIZE = "size", t.USER_ID = "uid", t.USER_NAME = "uname";
})(U || (U = {}));
const on = 32, fn = "=";
class J {
  mKey;
  mValue;
  mBytes;
  constructor(n = "", e = "", i = null) {
    this.mKey = n, this.mValue = e, this.mBytes = i;
  }
  static serialize(n, e) {
    if (!n || !e)
      return new Uint8Array(0);
    const i = ` ${n}=${e}
`, r = i.length.toString().length;
    let s = i.length + r;
    s < s.toString().length + i.length && (s += 1);
    const c = s.toString() + i;
    return g.encodeString(c);
  }
  static deserialize(n, e = 0) {
    if (!g.isUint8Array(n))
      return null;
    const i = J.findNextLengthEndIndex(n, e);
    if (i < 0)
      return null;
    const r = g.decodeString(n.slice(e, i)), s = parseInt(r, 10);
    if (isNaN(s))
      return null;
    const c = i + 1, f = e + s, l = g.decodeString(n.slice(c, f)), a = l.indexOf(fn), o = l.substring(0, a), _ = l.substring(a + 1).replace(/\n$/, ""), m = g.cloneUint8Array(n, e, e + s);
    return new J(o, _, m);
  }
  static findNextLengthEndIndex(n, e) {
    let i = e + 1;
    for (; i < n.byteLength; ) {
      if (n[i] === on)
        return i;
      i += 1;
    }
    return -1;
  }
  get key() {
    return this.mKey;
  }
  get value() {
    return this.mValue;
  }
  get bytes() {
    return this.toUint8Array();
  }
  /**
   * the value parsed as an integer, or undefined if the parse operation fails
   */
  get intValue() {
    const n = parseInt(this.value);
    return isNaN(n) ? void 0 : n;
  }
  /**
   * the value parsed as a float, or undefined if the parse operation fails
   */
  get floatValue() {
    const n = parseFloat(this.value);
    return isNaN(n) ? void 0 : n;
  }
  toUint8Array() {
    return g.isUint8Array(this.mBytes) || (this.mBytes = J.serialize(this.key, this.value)), this.mBytes;
  }
  toJSON() {
    const { key: n, value: e, bytes: i } = this, r = g.getDebugHexString(i);
    return {
      key: n,
      value: e,
      content: r
    };
  }
}
var xe;
(function(t) {
  const n = [
    U.COMMENT,
    U.GROUP_ID,
    U.GROUP_NAME,
    U.HDR_CHARSET,
    U.LINK_PATH,
    U.MODIFICATION_TIME,
    U.PATH,
    U.SIZE,
    U.USER_ID,
    U.USER_NAME
  ];
  function e(i) {
    return n.includes(i);
  }
  t.isKnownHeaderKey = e;
})(xe || (xe = {}));
class F {
  valueMap;
  constructor(n = []) {
    this.valueMap = {};
    for (const e of n)
      this.valueMap[e.key] = e;
  }
  static deserialize(n, e = 0) {
    const i = F.deserializeSegments(n, e);
    return new F(i);
  }
  static fromAttributes(n) {
    const e = F.parseSegmentsFromAttributes(n);
    return new F(e);
  }
  static serializeAttributes(n) {
    const e = F.parseSegmentsFromAttributes(n);
    return F.serializeSegments(e);
  }
  static parseSegmentsFromAttributes(n) {
    if (!g.isObject(n))
      return [];
    const e = [];
    for (const [i, r] of Object.entries(n)) {
      const s = g.isString(r) ? r : String(r);
      e.push(new J(i, s));
    }
    return e;
  }
  static serializeSegments(n) {
    if (!Array.isArray(n) || n.length <= 0)
      return new Uint8Array(0);
    let e = 0, i = [];
    for (const c of n) {
      const f = c.toUint8Array();
      i.push(f), e += f.byteLength;
    }
    const r = new Uint8Array(e);
    let s = 0;
    for (const c of i)
      r.set(c, s), s += c.byteLength;
    return r;
  }
  /**
   * Wraps the given file name (if necessary) with the 'PaxHeader' metadata indicator.
   * If the indicator already exists in the given file name, this does nothing.
   */
  static wrapFileName(n) {
    if (!g.isString(n) || n.includes(R.PAX_HEADER_PREFIX))
      return n;
    let e = n.lastIndexOf("/");
    return e >= 0 ? F.insertPaxAt(n, "/", e) : (e = n.lastIndexOf("\\"), e >= 0 ? F.insertPaxAt(n, "\\", e) : F.makeTopLevelPrefix(n, "/", 0));
  }
  static insertPaxAt(n, e, i) {
    const r = p.fileName.size;
    return n.length < r ? n.substring(0, i) + e + R.PAX_HEADER_PREFIX + n.substring(i) : F.makeTopLevelPrefix(n, "/", i + 1);
  }
  static makeTopLevelPrefix(n, e, i) {
    const r = p.fileName.size;
    let s = R.PAX_HEADER_PREFIX + e + n.substring(i);
    return s.length > r && (s = s.substring(0, r - 2) + "\0\0"), s;
  }
  static deserializeSegments(n, e) {
    const i = [];
    let r = e, s = J.deserialize(n, r);
    for (; s !== null; )
      i.push(s), r += s.bytes.byteLength, s = J.deserialize(n, r);
    return i;
  }
  /**
   * See `PaxHeaderKey.ACCESS_TIME` for more info
   */
  get accessTime() {
    return this.getFloat(U.ACCESS_TIME);
  }
  /**
   * See `PaxHeaderKey.CHARSET` for more info
   */
  get charset() {
    return this.get(U.CHARSET);
  }
  /**
   * See `PaxHeaderKey.COMMENT` for more info
   */
  get comment() {
    return this.get(U.COMMENT);
  }
  /**
   * See `PaxHeaderKey.GROUP_ID` for more info
   */
  get groupId() {
    return this.getInt(U.GROUP_ID);
  }
  /**
   * See `PaxHeaderKey.GROUP_NAME` for more info
   */
  get groupName() {
    return this.get(U.GROUP_NAME);
  }
  /**
   * See `PaxHeaderKey.HDR_CHARSET` for more info
   */
  get hdrCharset() {
    return this.get(U.HDR_CHARSET);
  }
  /**
   * See `PaxHeaderKey.LINK_PATH` for more info
   */
  get linkPath() {
    return this.get(U.LINK_PATH);
  }
  /**
   * See `PaxHeaderKey.MODIFICATION_TIME` for more info
   */
  get modificationTime() {
    return this.getFloat(U.MODIFICATION_TIME);
  }
  /**
   * See `PaxHeaderKey.PATH` for more info
   */
  get path() {
    return this.get(U.PATH);
  }
  /**
   * See `PaxHeaderKey.SIZE` for more info
   */
  get size() {
    return this.getInt(U.SIZE);
  }
  /**
   * See `PaxHeaderKey.USER_ID` for more info
   */
  get userId() {
    return this.getInt(U.USER_ID);
  }
  /**
   * See `PaxHeaderKey.USER_NAME` for more info
   */
  get userName() {
    return this.get(U.USER_NAME);
  }
  /**
   * Converts modificationTime to standard javascript epoch time.
   */
  get lastModified() {
    const n = this.modificationTime;
    return n ? g.paxTimeToDate(n) : void 0;
  }
  /**
   * @returns an array of the keys in this header
   */
  keys() {
    return Object.keys(this.valueMap);
  }
  /**
   * @returns an array of the segments in this header
   */
  values() {
    return Object.values(this.valueMap);
  }
  /**
   * Removes any unknown or un-standardized keys from this header.
   * @returns `this` for operation chaining
   */
  clean() {
    for (const n of this.keys())
      xe.isKnownHeaderKey(n) || delete this.valueMap[n];
    return this;
  }
  /**
   * @returns true if the value map of this parsed header contains the given key
   */
  has(n) {
    return g.isDefined(this.valueMap[n]);
  }
  /**
   * @returns the value parsed from the bytes of this header for the given key,
   * or `undefined` if the key did not exist in the header.
   */
  get(n) {
    return this.valueMap[n]?.value;
  }
  /**
   * Parse the value for the given key as an int.
   * @returns undefined if the key does not exist or the parse operation fails.
   */
  getInt(n) {
    return this.valueMap[n]?.intValue;
  }
  /**
   * Parse the value for the given key as a float.
   * @returns undefined if the key does not exist or the parse operation fails.
   */
  getFloat(n) {
    return this.valueMap[n]?.floatValue;
  }
  /**
   * Serializes the underlying value map of this instance into a set of PAX sectors.
   */
  toUint8Array() {
    return F.serializeSegments(this.values());
  }
  /**
   * Adds any necessary padding to the serialized output to ensure the length
   * of the output is a multiple of `SECTOR_SIZE`.
   *
   * See `toUint8Array()` for more info.
   */
  toUint8ArrayPadded() {
    const n = this.toUint8Array();
    let e = g.getSectorOffsetDelta(n.byteLength);
    return e > 0 ? g.concatUint8Arrays(n, new Uint8Array(e)) : n;
  }
  toJSON() {
    const { valueMap: n } = this, e = this.toUint8Array(), i = g.getDebugBufferJson(e);
    return {
      attributes: n,
      buffer: i
    };
  }
}
var k;
(function(t) {
  t.UNKNOWN = "UNKNOWN", t.NORMAL_FILE = "0", t.NORMAL_FILE_ALT1 = "\0", t.NORMAL_FILE_ALT2 = "", t.HARD_LINK = "1", t.SYMBOLIC_LINK = "2", t.CHARACTER_SPECIAL = "3", t.BLOCK_SPECIAL = "4", t.DIRECTORY = "5", t.FIFO = "6", t.CONTIGUOUS_FILE = "7", t.GLOBAL_EXTENDED_HEADER = "g", t.LOCAL_EXTENDED_HEADER = "x", t.GNU_LONG_LINK_PATH_HEADER = "K", t.GNU_LONG_PATH_HEADER = "L", t.GNU_LONG_PATH_HEADER_ALT1 = "N";
})(k || (k = {}));
var G;
(function(t) {
  t.CHECKSUM_SEED_STRING = "".padStart(p.headerChecksum.size, " "), t.CHECKSUM_SEED = g.generateChecksum(g.encodeString(t.CHECKSUM_SEED_STRING)), t.ALL_FIELDS = p.all(), t.CHECKSUM_FIELDS = p.checksumSet();
  function n(c, f) {
    return p.ustarIndicator.sliceString(c, f).startsWith(R.USTAR_TAG);
  }
  t.isUstarSector = n;
  function e(c) {
    return c === k.DIRECTORY;
  }
  t.isTarHeaderLinkIndicatorTypeDirectory = e;
  function i(c) {
    switch (c) {
      case k.NORMAL_FILE:
      case k.NORMAL_FILE_ALT1:
      case k.NORMAL_FILE_ALT2:
      case k.CONTIGUOUS_FILE:
        return !0;
      default:
        return !1;
    }
  }
  t.isTarHeaderLinkIndicatorTypeFile = i;
  function r(c) {
    switch (c) {
      case k.LOCAL_EXTENDED_HEADER:
      case k.GLOBAL_EXTENDED_HEADER:
        return !0;
      default:
        return !1;
    }
  }
  t.isTarHeaderLinkIndicatorTypePax = r;
  function s(c, f = 0) {
    if (!g.isUint8Array(c))
      return -1;
    const a = c.byteLength;
    let o = Math.max(0, f);
    for (; o < a && !n(c, o); )
      o = g.advanceSectorOffset(o, a);
    return o < a ? o : -1;
  }
  t.findNextUstarSectorOffset = s;
})(G || (G = {}));
class H {
  mValueMap = H.defaultValues();
  constructor(n = {}) {
    this.update(n);
  }
  static isUstarHeader(n) {
    return !!(n && n instanceof H);
  }
  /**
   * @returns A new `UstarHeader` instance based on the given attributes (if they are a POJO).
   * Note that if the given value is already a UstarHeader instance, this will return it as-is.
   */
  static fromAttributes(n) {
    return H.isUstarHeader(n) ? n : new H(n);
  }
  /**
   * Short-hand for constructing a new `UstarHeader` and immediately calling `toUint8Array()` on it
   */
  static serializeAttributes(n) {
    return H.fromAttributes(n).toUint8Array();
  }
  /**
   * Parses out a UstarHeader instance from the given input buffer, at the given offset.
   * The given offset must be a multiple of SECTOR_SIZE.
   *
   * If the sector at the given offset is not marked with a ustar indicator,
   * this will return null.
   */
  static deserialize(n, e = 0) {
    if (!G.isUstarSector(n, e))
      return null;
    const i = {};
    for (const r of G.ALL_FIELDS)
      i[r.name] = r.readFrom(n, e);
    return new H(i);
  }
  static defaultValues() {
    return {
      fileName: "",
      fileMode: R.FILE_MODE_DEFAULT,
      groupUserId: 0,
      ownerUserId: 0,
      fileSize: 0,
      lastModified: g.getUstarTimestamp(),
      headerChecksum: 0,
      linkedFileName: "",
      typeFlag: k.NORMAL_FILE,
      ustarIndicator: R.USTAR_INDICATOR_VALUE,
      ustarVersion: R.USTAR_VERSION_VALUE,
      ownerUserName: "",
      ownerGroupName: "",
      deviceMajorNumber: "00",
      deviceMinorNumber: "00",
      fileNamePrefix: ""
    };
  }
  get fileName() {
    return this.mValueMap.fileName;
  }
  set fileName(n) {
    this.mValueMap.fileName = n;
  }
  get fileMode() {
    return this.mValueMap.fileMode;
  }
  set fileMode(n) {
    this.mValueMap.fileMode = n;
  }
  get ownerUserId() {
    return this.mValueMap.ownerUserId;
  }
  set ownerUserId(n) {
    this.mValueMap.ownerUserId = n;
  }
  get groupUserId() {
    return this.mValueMap.groupUserId;
  }
  set groupUserId(n) {
    this.mValueMap.groupUserId = n;
  }
  get fileSize() {
    return this.mValueMap.fileSize;
  }
  set fileSize(n) {
    this.mValueMap.fileSize = n;
  }
  get lastModified() {
    return this.mValueMap.lastModified;
  }
  set lastModified(n) {
    this.mValueMap.lastModified = g.sanitizeDateTimeAsUstar(n);
  }
  get headerChecksum() {
    return this.mValueMap.headerChecksum;
  }
  set headerChecksum(n) {
    this.mValueMap.headerChecksum = n;
  }
  get linkedFileName() {
    return this.mValueMap.linkedFileName;
  }
  set linkedFileName(n) {
    this.mValueMap.linkedFileName = n;
  }
  get typeFlag() {
    return this.mValueMap.typeFlag;
  }
  set typeFlag(n) {
    this.mValueMap.typeFlag = n;
  }
  get ustarIndicator() {
    return this.mValueMap.ustarIndicator;
  }
  get ustarVersion() {
    return this.mValueMap.ustarVersion;
  }
  set ustarVersion(n) {
    this.mValueMap.ustarVersion = n;
  }
  get ownerUserName() {
    return this.mValueMap.ownerUserName;
  }
  set ownerUserName(n) {
    this.mValueMap.ownerUserName = n;
  }
  get ownerGroupName() {
    return this.mValueMap.ownerGroupName;
  }
  set ownerGroupName(n) {
    this.mValueMap.ownerGroupName = n;
  }
  get deviceMajorNumber() {
    return this.mValueMap.deviceMajorNumber;
  }
  set deviceMajorNumber(n) {
    this.mValueMap.deviceMajorNumber = n;
  }
  get deviceMinorNumber() {
    return this.mValueMap.deviceMinorNumber;
  }
  set deviceMinorNumber(n) {
    this.mValueMap.deviceMinorNumber = n;
  }
  get fileNamePrefix() {
    return this.mValueMap.fileNamePrefix;
  }
  set fileNamePrefix(n) {
    this.mValueMap.fileNamePrefix = n;
  }
  get isFileHeader() {
    return G.isTarHeaderLinkIndicatorTypeFile(this.typeFlag);
  }
  get isDirectoryHeader() {
    return G.isTarHeaderLinkIndicatorTypeDirectory(this.typeFlag);
  }
  get isPaxHeader() {
    return this.isLocalPaxHeader || this.isGlobalPaxHeader;
  }
  get isGlobalPaxHeader() {
    return this.typeFlag === k.GLOBAL_EXTENDED_HEADER;
  }
  get isLocalPaxHeader() {
    return this.typeFlag === k.LOCAL_EXTENDED_HEADER;
  }
  get isGnuLongHeader() {
    return this.isGnuLongLinkPathHeader || this.isGnuLongPathHeader;
  }
  get isGnuLongLinkPathHeader() {
    return this.typeFlag === k.GNU_LONG_LINK_PATH_HEADER;
  }
  get isGnuLongPathHeader() {
    return this.typeFlag === k.GNU_LONG_PATH_HEADER || this.typeFlag === k.GNU_LONG_PATH_HEADER_ALT1;
  }
  update(n) {
    return Object.assign(this.mValueMap, n), this;
  }
  toAttributes() {
    return Object.assign({}, this.mValueMap);
  }
  toUint8Array() {
    const n = new Uint8Array(R.HEADER_SIZE);
    let e = G.CHECKSUM_SEED;
    for (const i of G.CHECKSUM_FIELDS)
      i.writeTo(n, 0, this.mValueMap[i.name]), e += i.calculateChecksum(n);
    return this.headerChecksum = e, p.headerChecksum.writeTo(n, 0, e), n;
  }
  toJSON() {
    const n = this.toAttributes(), e = this.toUint8Array(), i = g.getDebugBufferJson(e);
    return {
      attributes: n,
      buffer: i
    };
  }
}
class z {
  ustar;
  pax;
  gnu;
  mPreamble;
  mIsGlobal;
  constructor(n) {
    const { ustar: e, pax: i, gnu: r, preamble: s, isPaxGlobal: c } = n;
    this.ustar = e, this.pax = i, this.gnu = r, this.mPreamble = s, this.mIsGlobal = !!c, this.trySyncPaxHeader();
  }
  static isTarHeader(n) {
    return !!(n && n instanceof z);
  }
  /**
   * @returns A new `TarHeader` instance based on the given attributes (if they are a POJO).
   * Note that if the given value is already a TarHeader instance, this will return it as-is.
   */
  static fromAttributes(n) {
    if (z.isTarHeader(n))
      return n;
    const e = new H(n), i = z.collectPaxRequiredAttributes(n);
    let r;
    if (i) {
      const [s, c] = z.splitBaseFileName(i.path);
      e.fileName = c, e.fileNamePrefix = s, r = F.fromAttributes(i);
    }
    return new z({ ustar: e, pax: r });
  }
  /**
   * Short-hand for constructing a new `TarHeader` and immediately calling `toUint8Array()` on it
   */
  static serializeAttributes(n) {
    return z.isTarHeader(n) ? n.toUint8Array() : z.fromAttributes(n).toUint8Array();
  }
  static collectPaxRequiredAttributes(n) {
    if (g.isObject(n)) {
      let e = {};
      if (n.fileName && n.fileName.length > p.fileName.size && (e.path = n.fileName), Object.keys(e).length > 0)
        return e;
    }
    return null;
  }
  static splitBaseFileName(n) {
    let e = n.lastIndexOf("/");
    return e >= 0 ? [n.substring(0, e), n.substring(e + 1)] : (e = n.lastIndexOf("\\"), e >= 0 ? [n.substring(0, e), n.substring(e + 1)] : ["", n]);
  }
  get preamble() {
    return this.mPreamble;
  }
  get fileName() {
    return this.pax?.path || this.gnu?.longPath || this.ustar.fileName;
  }
  get fileMode() {
    return this.ustar.fileMode;
  }
  get ownerUserId() {
    return this.pax?.userId || this.ustar.ownerUserId;
  }
  get groupUserId() {
    return this.pax?.groupId || this.ustar.groupUserId;
  }
  get fileSize() {
    return this.pax?.size || this.ustar.fileSize;
  }
  get lastModified() {
    return this.pax?.lastModified || this.ustar.lastModified;
  }
  get headerChecksum() {
    return this.ustar.headerChecksum;
  }
  get linkedFileName() {
    return this.pax?.linkPath || this.gnu?.longLinkPath || this.ustar.linkedFileName;
  }
  get typeFlag() {
    return this.ustar.typeFlag;
  }
  get ustarIndicator() {
    return this.ustar.ustarIndicator;
  }
  get ustarVersion() {
    return this.ustar.ustarVersion;
  }
  get ownerUserName() {
    return this.pax?.userName || this.ustar.ownerUserName;
  }
  get ownerGroupName() {
    return this.pax?.groupName || this.ustar.ownerGroupName;
  }
  get deviceMajorNumber() {
    return this.ustar.deviceMajorNumber;
  }
  get deviceMinorNumber() {
    return this.ustar.deviceMinorNumber;
  }
  get fileNamePrefix() {
    return this.ustar.fileNamePrefix;
  }
  get isFileHeader() {
    return this.ustar.isFileHeader;
  }
  get isDirectoryHeader() {
    return this.ustar.isDirectoryHeader;
  }
  get isPaxHeader() {
    return this.isLocalPaxHeader || this.isGlobalPaxHeader;
  }
  get isGlobalPaxHeader() {
    return this.isGlobalPaxPreHeader || this.isGlobalPaxPostHeader;
  }
  get isLocalPaxHeader() {
    return this.isLocalPaxPreHeader || this.isLocalPaxPostHeader;
  }
  get isGlobalPaxPreHeader() {
    return this.ustar.isGlobalPaxHeader;
  }
  get isLocalPaxPreHeader() {
    return this.ustar.isLocalPaxHeader;
  }
  get isGlobalPaxPostHeader() {
    return this.preamble?.isGlobalPaxHeader ?? !1;
  }
  get isLocalPaxPostHeader() {
    return this.preamble?.isLocalPaxHeader ?? !1;
  }
  get isGnuLongPathHeader() {
    return this.isGnuLongPathPreHeader || this.isGnuLongPathPostHeader;
  }
  get isGnuLongLinkPathHeader() {
    return this.isGnuLongLinkPathPreHeader || this.isGnuLongLinkPathPostHeader;
  }
  get isGnuLongPathPreHeader() {
    return this.ustar.isGnuLongPathHeader;
  }
  get isGnuLongLinkPathPreHeader() {
    return this.ustar.isGnuLongLinkPathHeader;
  }
  get isGnuLongPathPostHeader() {
    return this.preamble?.isGnuLongPathHeader ?? !1;
  }
  get isGnuLongLinkPathPostHeader() {
    return this.preamble?.isGnuLongLinkPathHeader ?? !1;
  }
  /**
   * Removes any unknown or un-standardized keys from
   * the PAX portion of this header (if one exists).
   *
   * See also `PaxHeader.clean()`.
   *
   * @returns `this` for operation chaining
   */
  clean() {
    return this.pax?.clean(), this;
  }
  /**
   * Ensures that things such as checksum values are
   * synchronized with the current underlying header states.
   *
   * @returns `this` for operation chaining
   */
  normalize() {
    return this.trySyncPaxHeader(), this;
  }
  /**
   * @returns A snapshot of the underlying buffer for this header
   */
  toUint8Array() {
    if (this.normalize(), !!!(this.isPaxHeader && this.pax && this.preamble))
      return this.ustar.toUint8Array();
    const e = this.preamble.toUint8Array(), i = this.pax.toUint8ArrayPadded(), r = this.ustar.toUint8Array(), s = e.byteLength + i.byteLength + r.byteLength, c = new Uint8Array(s);
    let f = 0;
    return c.set(e, f), f += e.byteLength, c.set(i, f), f += i.byteLength, c.set(r, f), c;
  }
  toJSON() {
    const { pax: n, preamble: e, gnu: i, ustar: r } = this;
    return { preamble: e, pax: n, gnu: i, ustar: r };
  }
  trySyncPaxHeader() {
    if (!this.pax)
      return;
    const n = this.fileName, e = this.pax.toUint8Array().byteLength, i = this.pax.lastModified, r = this.mIsGlobal ? k.GLOBAL_EXTENDED_HEADER : k.LOCAL_EXTENDED_HEADER, s = {
      fileName: n,
      typeFlag: r,
      lastModified: i,
      fileSize: e
    };
    this.mPreamble ? this.mPreamble.update(s) : this.mPreamble = new H(s);
  }
}
class Ae {
  mHeader;
  mHeaderByteLength;
  mContent;
  mOffset;
  mContext;
  constructor(n = {}) {
    let { header: e, headerAttributes: i, headerByteLength: r, content: s, offset: c, context: f } = n;
    e || (e = z.fromAttributes(i || {})), s || (s = null), c || (c = 0), f || (f = null);
    const l = g.sizeofUint8Array(s);
    !e.pax && e.fileSize !== l && l > 0 && (e.ustar.fileSize = l), r || (r = e.toUint8Array().byteLength), this.mHeader = e, this.mHeaderByteLength = r, this.mContent = s, this.mOffset = c, this.mContext = f;
  }
  static isArchiveEntry(n) {
    return !!(n && n instanceof Ae);
  }
  // =================================================================
  // TarHeader Interface Fields
  // =================================================================
  get fileName() {
    return this.header.fileName;
  }
  get fileSize() {
    return this.header.fileSize;
  }
  get fileMode() {
    return this.header.fileMode;
  }
  get ownerUserId() {
    return this.header.ownerUserId;
  }
  get groupUserId() {
    return this.header.groupUserId;
  }
  get lastModified() {
    return this.header.lastModified;
  }
  get headerChecksum() {
    return this.header.headerChecksum;
  }
  get linkedFileName() {
    return this.header.linkedFileName;
  }
  get typeFlag() {
    return this.header.typeFlag;
  }
  get ustarIndicator() {
    return this.header.ustarIndicator;
  }
  get ustarVersion() {
    return this.header.ustarVersion;
  }
  get ownerUserName() {
    return this.header.ownerUserName;
  }
  get ownerGroupName() {
    return this.header.ownerGroupName;
  }
  get deviceMajorNumber() {
    return this.header.deviceMajorNumber;
  }
  get deviceMinorNumber() {
    return this.header.deviceMinorNumber;
  }
  get fileNamePrefix() {
    return this.header.fileNamePrefix;
  }
  // =================================================================
  // Introspection Fields
  // =================================================================
  /**
   * The header metadata parsed out for this entry.
   * If you are attempting to read the content of this entry,
   * do not modify this instance.
   */
  get header() {
    return this.mHeader;
  }
  /**
   * The file content for this entry.
   * This may be null for entries loaded asynchronously, or
   * for non-file entries like directories.
   */
  get content() {
    return this.mContent;
  }
  /**
   * The starting absolute index (inclusive) in the source buffer that this entry was parsed from.
   * Returns zero by default if this was not parsed by a source buffer.
   */
  get sourceOffset() {
    return this.mOffset;
  }
  /**
   * The size in bytes of the header in the source buffer that this entry was parsed from.
   * Returns zero by default if this was not parsed by a source buffer.
   */
  get sourceHeaderByteLength() {
    return this.mHeaderByteLength;
  }
  /**
   * The context (if any) from which this entry was parsed.
   * The context will include global data about things such as
   * the origin of the archive and global pax headers.
   */
  get sourceContext() {
    return this.mContext;
  }
  isDirectory() {
    return this.header.isDirectoryHeader;
  }
  isFile() {
    return this.header.isFileHeader;
  }
  /**
   * Convenience for decoding the current content buffer as a string.
   * Note that if the content was not loaded for whatever reason, this
   * will return an empty string.
   * @returns The decoded string data from the currently assigned content,
   * or an empty string if there is no content assigned.
   */
  text() {
    return g.decodeString(this.content);
  }
  /**
   * Builds on top of `readNextContentChunk()` and creates an async iterator
   * to consume these data chunks from.
   *
   * @returns an async iterator to consume file content chunks from
   */
  getContentChunks() {
    return new an(this);
  }
  /**
   * Reads the next chunk of data for the content of this entry from
   * the assigned source context.
   *
   * This is only applicable in async contexts, where the entry content
   * is not already available via the `content` property.
   *
   * @returns The next byte array chunk if one exists, or null if there are no content bytes left
   * (or the current source context is out of range of this entry)
   */
  async readNextContentChunk() {
    return this.sourceContext?.tryLoadNextEntryContentChunk(this) ?? null;
  }
  /**
   * Only necessary if this entry was extracted from an async buffer, since the entry
   * does not hold the content of async buffers by default.
   *
   * If the entry was extracted synchronously, its content will be available via the "content" property.
   *
   * Do not use this on entries that have not been parsed from a source buffer,
   * otherwise it will very likely return garbage data.
   *
   * Prefer to use `readNextContentChunk` over this when possible, as using this during
   * archive read iteration can cause double-loading of the same data and reduce performance.
   *
   * @param buffer - the source to read content from
   * @param offset - the _relative_ offset of the content to read;
   * 					setting this to 42 will start reading at the 42nd byte index within the content block
   * @param length - the number of bytes to read after the offset
   */
  async readContentFrom(n, e = 0, i = 0) {
    const r = this.fileSize, s = this.sourceOffset + this.sourceHeaderByteLength, c = s + r, f = s + g.clamp(e, 0, r), l = Math.max(0, c - f), a = i > 0 ? Math.min(i, l) : l;
    return n.read(f, a);
  }
  /**
   * @returns This instance serialized as a single slice for a tar buffer
   */
  toUint8Array() {
    const n = this.header.toUint8Array(), e = this.content?.byteLength ?? 0, i = g.roundUpSectorOffset(n.byteLength + e), r = new Uint8Array(i);
    return r.set(n, 0), e > 0 && r.set(this.content, n.byteLength), r;
  }
  /**
   * Overridden to prevent circular reference errors / huge memory spikes that would
   * include the underlying content by default.
   */
  toJSON() {
    const { header: n, fileName: e, fileSize: i, content: r, sourceOffset: s, sourceHeaderByteLength: c } = this, f = this.isFile(), l = this.isDirectory(), a = f ? "file" : l ? "directory" : "complex", o = r ? "Uint8Array[" + r.byteLength + "]" : "null", _ = c + i;
    return {
      name: e,
      size: i,
      type: a,
      offset: s,
      byteLength: _,
      header: n,
      contentType: o,
      content: g.getDebugHexString(r)
    };
  }
}
class Rt {
  input;
  constructor(n) {
    this.input = n;
  }
  get byteLength() {
    return this.input.byteLength;
  }
  read(n, e) {
    const i = this.input.byteLength, r = Math.min(n, i), s = Math.min(r + e, i);
    return Promise.resolve(this.input.slice(r, s));
  }
}
const cn = R.SECTOR_SIZE, Lt = R.SECTOR_SIZE * 1e4 * 4;
function hn(t) {
  return Object.assign({
    blockSize: Lt / 2
  }, t);
}
class un {
  mInput;
  blockSize;
  mOffset = 0;
  constructor(n, e = {}) {
    this.mInput = g.isUint8Array(n) ? new Rt(n) : n;
    let { blockSize: i } = hn(e);
    i = g.clamp(i, cn, Lt), i = g.roundUpSectorOffset(i), this.blockSize = i;
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  get input() {
    return this.mInput;
  }
  get byteLength() {
    return this.mInput.byteLength;
  }
  get currentOffset() {
    return this.mOffset;
  }
  async tryNext() {
    return (await this.next())?.value?.buffer ?? null;
  }
  /**
   * Grab the next `blockSize` chunk of data from the input.
   * See `AsyncIterableIterator` for more info.
   */
  async next() {
    const n = this.input, e = this.currentOffset, i = this.byteLength;
    if (e >= i)
      return { done: !0, value: null };
    const r = Math.min(this.blockSize, i - e), s = await n.read(e, r);
    return this.mOffset += s.byteLength, { done: !1, value: { source: n, buffer: s, offset: e } };
  }
}
class ln {
  longPath;
  longLinkPath;
  constructor(n) {
    this.longPath = n.longPath, this.longLinkPath = n.longLinkPath;
  }
}
const En = R.SECTOR_SIZE * 1e5;
var X;
(function(t) {
  t.ERR_ENTRY_CONTENT_MIN_BUFFER_LENGTH_NOT_MET = "ERR_ENTRY_CONTENT_MIN_BUFFER_LENGTH_NOT_MET", t.ERR_HEADER_PAX_MIN_BUFFER_LENGTH_NOT_MET = "ERR_HEADER_PAX_MIN_BUFFER_LENGTH_NOT_MET", t.ERR_HEADER_MISSING_POST_PAX_SEGMENT = "ERR_HEADER_MISSING_POST_PAX_SEGMENT", t.ERR_MIN_BUFFER_LENGTH_NOT_MET = "ERR_MIN_BUFFER_LENGTH_NOT_MET", t.ERR_MISSING_HEADER_SEGMENT = "ERR_MISSING_HEADER_SEGMENT";
})(X || (X = {}));
class _e {
  bufferIterator;
  mGlobalPaxHeaders = [];
  mBufferCache = null;
  mOffset = 0;
  mHasSyncInput;
  constructor(n) {
    this.bufferIterator = n, this.mHasSyncInput = this.bufferIterator.input instanceof Rt;
  }
  static withInput(n, e) {
    return new _e(new un(n, e));
  }
  [Symbol.asyncIterator]() {
    return this;
  }
  get source() {
    return this.bufferIterator.input;
  }
  get globalPaxHeaders() {
    return this.mGlobalPaxHeaders;
  }
  async readAllEntries() {
    const n = [];
    for await (const e of this)
      n.push(e);
    return n;
  }
  async next() {
    const n = await this.tryParseNextEntry();
    return n !== null ? { done: !1, value: n } : { done: !0, value: null };
  }
  async tryLoadNextEntryContentChunk(n) {
    if (n.sourceContext !== this || n.header.fileSize <= 0)
      return null;
    const e = this.bufferIterator.currentOffset, i = n.sourceOffset + n.sourceHeaderByteLength, r = i + n.header.fileSize;
    if (e < i || e >= r)
      return null;
    this.mBufferCache || await this.loadNextChunk();
    const s = Math.max(0, r - e);
    let c = this.mBufferCache.slice(this.mOffset);
    return s < c.byteLength ? (c = c.slice(0, s), this.mBufferCache = this.mBufferCache.slice(this.mOffset + s), this.mOffset = 0) : this.clearBufferCache(), c;
  }
  clearBufferCache() {
    this.mBufferCache = null, this.mOffset = 0;
  }
  getBufferCacheSlice(n, e) {
    return g.cloneUint8Array(this.mBufferCache, n, e);
  }
  async tryRequireBufferSize(n) {
    return await this.requireBufferSize(n) !== null;
  }
  async requireBufferSize(n) {
    for (; !this.mBufferCache || this.mBufferCache.byteLength < n; )
      if (!await this.loadNextChunk())
        return this.clearBufferCache(), null;
    return this.mBufferCache;
  }
  async loadNextChunk() {
    const n = await this.bufferIterator.tryNext();
    return n ? (this.mBufferCache ? this.mBufferCache = g.concatUint8Arrays(this.mBufferCache, n) : (this.mBufferCache = n, this.mOffset = 0), !0) : !1;
  }
  async tryParseNextEntry() {
    const n = await this.tryParseNextHeader();
    if (n === null)
      return this.clearBufferCache(), null;
    const e = this, i = this.bufferIterator.currentOffset - this.mBufferCache.byteLength, { header: r, headerOffset: s, contentOffset: c } = n, f = c - s, l = c + r.fileSize, a = s + i, o = g.roundUpSectorOffset(l);
    let _ = null;
    if (this.mHasSyncInput && r.fileSize > 0) {
      if (!await this.tryRequireBufferSize(o))
        throw X.ERR_ENTRY_CONTENT_MIN_BUFFER_LENGTH_NOT_MET;
      _ = this.getBufferCacheSlice(c, l);
    }
    return o + R.SECTOR_SIZE <= this.mBufferCache.byteLength ? (this.mBufferCache = this.getBufferCacheSlice(o), this.mOffset = 0) : this.mOffset = o, new Ae({
      header: r,
      offset: a,
      headerByteLength: f,
      content: _,
      context: e
    });
  }
  async tryParseNextHeader() {
    if (!await this.tryRequireBufferSize(this.mOffset + R.HEADER_SIZE))
      return null;
    let n = G.findNextUstarSectorOffset(this.mBufferCache, this.mOffset);
    for (; n < 0 && await this.loadNextChunk(); )
      n = G.findNextUstarSectorOffset(this.mBufferCache, this.mOffset), n < 0 && this.mBufferCache.byteLength >= En && this.clearBufferCache();
    if (n < 0)
      return this.clearBufferCache(), null;
    let e = n, i = this.getBufferCacheSlice(e, e + R.HEADER_SIZE), r = H.deserialize(i), s = g.advanceSectorOffset(e, this.mBufferCache.byteLength);
    return r.isPaxHeader ? this.parseNextPaxHeader(r, e, s) : r.isGnuLongHeader ? this.parseNextGnuLongHeader(r, e, s) : {
      header: new z({ ustar: r }),
      headerOffset: e,
      contentOffset: s
    };
  }
  async parseNextPaxHeader(n, e, i) {
    const r = i + g.roundUpSectorOffset(n.fileSize), s = r + R.HEADER_SIZE, c = n.isGlobalPaxHeader, f = n;
    if (!await this.tryRequireBufferSize(s))
      throw X.ERR_HEADER_PAX_MIN_BUFFER_LENGTH_NOT_MET;
    const l = F.deserialize(this.mBufferCache, i);
    if (i = r, !G.isUstarSector(this.mBufferCache, i))
      throw X.ERR_HEADER_MISSING_POST_PAX_SEGMENT;
    const a = i, o = this.getBufferCacheSlice(a, a + R.HEADER_SIZE);
    n = H.deserialize(o), i = g.advanceSectorOffsetUnclamped(i);
    const _ = new z({
      ustar: n,
      pax: l,
      preamble: f
    });
    return c && this.mGlobalPaxHeaders.push(_), {
      header: _,
      headerOffset: e,
      contentOffset: i
    };
  }
  async parseNextGnuLongHeader(n, e, i) {
    const r = i + g.roundUpSectorOffset(n.fileSize), s = r + R.HEADER_SIZE, c = n;
    if (!await this.tryRequireBufferSize(s))
      throw X.ERR_MIN_BUFFER_LENGTH_NOT_MET;
    const f = this.getBufferCacheSlice(i, i + n.fileSize), l = g.decodeString(f), a = new ln({
      longPath: n.isGnuLongPathHeader ? l : void 0,
      longLinkPath: n.isGnuLongLinkPathHeader ? l : void 0
    });
    if (i = r, !G.isUstarSector(this.mBufferCache, i))
      throw X.ERR_MISSING_HEADER_SEGMENT;
    const o = i, _ = this.getBufferCacheSlice(o, o + R.HEADER_SIZE);
    return n = H.deserialize(_), i = g.advanceSectorOffsetUnclamped(i), {
      header: new z({
        ustar: n,
        gnu: a,
        preamble: c
      }),
      headerOffset: e,
      contentOffset: i
    };
  }
}
class Pe {
  entries;
  constructor(n = []) {
    this.entries = n;
  }
  /**
   * Combines the given array of entries into a single, complete tarball buffer
   */
  static serialize(n) {
    let e = R.TERMINAL_PADDING_SIZE;
    const i = [];
    for (const c of n) {
      const f = c.toUint8Array();
      i.push(f), e += f.byteLength;
    }
    const r = new Uint8Array(e);
    let s = 0;
    for (const c of i)
      r.set(c, s), s += c.byteLength;
    return r;
  }
  /**
   * @returns a complete tar buffer from all the currently set tar entries in this instance.
   */
  toUint8Array() {
    return Pe.serialize(this.entries);
  }
  /**
   * Convenience for appending a new entry to the existing `entries` array
   * @returns `this` for operation chaining
   */
  addEntry(n) {
    return this.entries.push(n), this;
  }
  /**
   * Convenience for appending a new entry to the existing `entries` array.
   * @returns `this` for operation chaining
   */
  addEntryWith(n, e) {
    return this.addEntry(new Ae({ headerAttributes: n, content: e }));
  }
  /**
   * Convenience option for building tarball data
   * @param path - the file name, e.g. './relative/path/to/your/file.txt'
   * @param content - the content of the file (shocker!)
   * @param headerOptions - custom options for this entry
   * @returns `this` for operation chaining
   */
  addTextFile(n, e, i) {
    return this.addBinaryFile(n, g.encodeString(e), i);
  }
  /**
   * Convenience option for building tarball data
   * @param path - the file name, e.g. './relative/path/to/your/file.bin'
   * @param content - the content of the file (shocker!)
   * @param headerOptions - custom options for this entry
   * @returns `this` for operation chaining
   */
  addBinaryFile(n, e, i = {}) {
    const r = Object.assign({
      fileName: n,
      fileSize: e.byteLength,
      typeFlag: k.NORMAL_FILE
    }, i);
    return this.addEntryWith(r, e);
  }
  /**
   * Convenience option for building tarball data
   * @param path - the directory name, e.g. './relative/path/to/your/dir'
   * @param headerOptions - custom options for this entry
   * @returns `this` for operation chaining
   */
  addDirectory(n, e = {}) {
    const i = Object.assign({
      fileName: n,
      typeFlag: k.DIRECTORY
    }, e);
    return this.addEntryWith(i);
  }
  /**
   * Removes any entries from this writer's cache that meet the given predicate condition.
   * @param predicate - delegate that will return true for any entry that should be removed.
   * @returns `this` for operation chaining
   */
  removeEntriesWhere(n) {
    return this.entries = this.entries.filter((e) => !n(e)), this;
  }
  /**
   * Convenience option for cleaning the header of each listed entry.
   * When headers are "cleaned", unknown PAX properties will be removed
   * (e.g. unwanted MacOS "quarantine" headers), and USTAR fields
   * will be normalized (if necessary).
   */
  cleanAllHeaders() {
    for (const n of this.entries)
      n.header.clean();
    return this;
  }
}
class ke extends Pe {
  constructor(n) {
    super(n);
  }
  /**
   * Parses an Archive instance from the given buffer, with all entries read into memory.
   * The buffer should come from a complete, uncompressed tar file.
   */
  static async extract(n) {
    const i = await _e.withInput(n).readAllEntries();
    return new ke(i);
  }
  /**
   * Iterate over entries in-place from a given source buffer.
   * The buffer should come from a complete, uncompressed tar file.
   */
  static read(n, e) {
    return _e.withInput(n, e);
  }
}
function ie(t) {
  let n = t.length;
  for (; --n >= 0; )
    t[n] = 0;
}
const dn = 3, gn = 258, xt = 29, _n = 256, Sn = _n + 1 + xt, Ut = 30, mn = 512, An = new Array((Sn + 2) * 2);
ie(An);
const In = new Array(Ut * 2);
ie(In);
const Tn = new Array(mn);
ie(Tn);
const pn = new Array(gn - dn + 1);
ie(pn);
const bn = new Array(xt);
ie(bn);
const Nn = new Array(Ut);
ie(Nn);
const wn = (t, n, e, i) => {
  let r = t & 65535 | 0, s = t >>> 16 & 65535 | 0, c = 0;
  for (; e !== 0; ) {
    c = e > 2e3 ? 2e3 : e, e -= c;
    do
      r = r + n[i++] | 0, s = s + r | 0;
    while (--c);
    r %= 65521, s %= 65521;
  }
  return r | s << 16 | 0;
};
var Ue = wn;
const Cn = () => {
  let t, n = [];
  for (var e = 0; e < 256; e++) {
    t = e;
    for (var i = 0; i < 8; i++)
      t = t & 1 ? 3988292384 ^ t >>> 1 : t >>> 1;
    n[e] = t;
  }
  return n;
}, On = new Uint32Array(Cn()), yn = (t, n, e, i) => {
  const r = On, s = i + e;
  t ^= -1;
  for (let c = i; c < s; c++)
    t = t >>> 8 ^ r[(t ^ n[c]) & 255];
  return t ^ -1;
};
var K = yn, Me = {
  2: "need dictionary",
  /* Z_NEED_DICT       2  */
  1: "stream end",
  /* Z_STREAM_END      1  */
  0: "",
  /* Z_OK              0  */
  "-1": "file error",
  /* Z_ERRNO         (-1) */
  "-2": "stream error",
  /* Z_STREAM_ERROR  (-2) */
  "-3": "data error",
  /* Z_DATA_ERROR    (-3) */
  "-4": "insufficient memory",
  /* Z_MEM_ERROR     (-4) */
  "-5": "buffer error",
  /* Z_BUF_ERROR     (-5) */
  "-6": "incompatible version"
  /* Z_VERSION_ERROR (-6) */
}, Mt = {
  /* Allowed flush values; see deflate() and inflate() below for details */
  Z_NO_FLUSH: 0,
  Z_FINISH: 4,
  Z_BLOCK: 5,
  Z_TREES: 6,
  /* Return codes for the compression/decompression functions. Negative values
  * are errors, positive values are used for special but normal events.
  */
  Z_OK: 0,
  Z_STREAM_END: 1,
  Z_NEED_DICT: 2,
  Z_STREAM_ERROR: -2,
  Z_DATA_ERROR: -3,
  Z_MEM_ERROR: -4,
  Z_BUF_ERROR: -5,
  /* The deflate compression method */
  Z_DEFLATED: 8
  //Z_NULL:                 null // Use -1 or null inline, depending on var type
};
const Dn = (t, n) => Object.prototype.hasOwnProperty.call(t, n);
var Rn = function(t) {
  const n = Array.prototype.slice.call(arguments, 1);
  for (; n.length; ) {
    const e = n.shift();
    if (e) {
      if (typeof e != "object")
        throw new TypeError(e + "must be non-object");
      for (const i in e)
        Dn(e, i) && (t[i] = e[i]);
    }
  }
  return t;
}, Ln = (t) => {
  let n = 0;
  for (let i = 0, r = t.length; i < r; i++)
    n += t[i].length;
  const e = new Uint8Array(n);
  for (let i = 0, r = 0, s = t.length; i < s; i++) {
    let c = t[i];
    e.set(c, r), r += c.length;
  }
  return e;
}, Bt = {
  assign: Rn,
  flattenChunks: Ln
};
let Pt = !0;
try {
  String.fromCharCode.apply(null, new Uint8Array(1));
} catch {
  Pt = !1;
}
const fe = new Uint8Array(256);
for (let t = 0; t < 256; t++)
  fe[t] = t >= 252 ? 6 : t >= 248 ? 5 : t >= 240 ? 4 : t >= 224 ? 3 : t >= 192 ? 2 : 1;
fe[254] = fe[254] = 1;
var xn = (t) => {
  if (typeof TextEncoder == "function" && TextEncoder.prototype.encode)
    return new TextEncoder().encode(t);
  let n, e, i, r, s, c = t.length, f = 0;
  for (r = 0; r < c; r++)
    e = t.charCodeAt(r), (e & 64512) === 55296 && r + 1 < c && (i = t.charCodeAt(r + 1), (i & 64512) === 56320 && (e = 65536 + (e - 55296 << 10) + (i - 56320), r++)), f += e < 128 ? 1 : e < 2048 ? 2 : e < 65536 ? 3 : 4;
  for (n = new Uint8Array(f), s = 0, r = 0; s < f; r++)
    e = t.charCodeAt(r), (e & 64512) === 55296 && r + 1 < c && (i = t.charCodeAt(r + 1), (i & 64512) === 56320 && (e = 65536 + (e - 55296 << 10) + (i - 56320), r++)), e < 128 ? n[s++] = e : e < 2048 ? (n[s++] = 192 | e >>> 6, n[s++] = 128 | e & 63) : e < 65536 ? (n[s++] = 224 | e >>> 12, n[s++] = 128 | e >>> 6 & 63, n[s++] = 128 | e & 63) : (n[s++] = 240 | e >>> 18, n[s++] = 128 | e >>> 12 & 63, n[s++] = 128 | e >>> 6 & 63, n[s++] = 128 | e & 63);
  return n;
};
const Un = (t, n) => {
  if (n < 65534 && t.subarray && Pt)
    return String.fromCharCode.apply(null, t.length === n ? t : t.subarray(0, n));
  let e = "";
  for (let i = 0; i < n; i++)
    e += String.fromCharCode(t[i]);
  return e;
};
var Mn = (t, n) => {
  const e = n || t.length;
  if (typeof TextDecoder == "function" && TextDecoder.prototype.decode)
    return new TextDecoder().decode(t.subarray(0, n));
  let i, r;
  const s = new Array(e * 2);
  for (r = 0, i = 0; i < e; ) {
    let c = t[i++];
    if (c < 128) {
      s[r++] = c;
      continue;
    }
    let f = fe[c];
    if (f > 4) {
      s[r++] = 65533, i += f - 1;
      continue;
    }
    for (c &= f === 2 ? 31 : f === 3 ? 15 : 7; f > 1 && i < e; )
      c = c << 6 | t[i++] & 63, f--;
    if (f > 1) {
      s[r++] = 65533;
      continue;
    }
    c < 65536 ? s[r++] = c : (c -= 65536, s[r++] = 55296 | c >> 10 & 1023, s[r++] = 56320 | c & 1023);
  }
  return Un(s, r);
}, Bn = (t, n) => {
  n = n || t.length, n > t.length && (n = t.length);
  let e = n - 1;
  for (; e >= 0 && (t[e] & 192) === 128; )
    e--;
  return e < 0 || e === 0 ? n : e + fe[t[e]] > n ? e : n;
}, Be = {
  string2buf: xn,
  buf2string: Mn,
  utf8border: Bn
};
function Pn() {
  this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
}
var kn = Pn;
const le = 16209, vn = 16191;
var Fn = function(n, e) {
  let i, r, s, c, f, l, a, o, _, m, h, d, C, I, T, O, N, E, y, B, S, L, w, A;
  const b = n.state;
  i = n.next_in, w = n.input, r = i + (n.avail_in - 5), s = n.next_out, A = n.output, c = s - (e - n.avail_out), f = s + (n.avail_out - 257), l = b.dmax, a = b.wsize, o = b.whave, _ = b.wnext, m = b.window, h = b.hold, d = b.bits, C = b.lencode, I = b.distcode, T = (1 << b.lenbits) - 1, O = (1 << b.distbits) - 1;
  e:
    do {
      d < 15 && (h += w[i++] << d, d += 8, h += w[i++] << d, d += 8), N = C[h & T];
      t:
        for (; ; ) {
          if (E = N >>> 24, h >>>= E, d -= E, E = N >>> 16 & 255, E === 0)
            A[s++] = N & 65535;
          else if (E & 16) {
            y = N & 65535, E &= 15, E && (d < E && (h += w[i++] << d, d += 8), y += h & (1 << E) - 1, h >>>= E, d -= E), d < 15 && (h += w[i++] << d, d += 8, h += w[i++] << d, d += 8), N = I[h & O];
            n:
              for (; ; ) {
                if (E = N >>> 24, h >>>= E, d -= E, E = N >>> 16 & 255, E & 16) {
                  if (B = N & 65535, E &= 15, d < E && (h += w[i++] << d, d += 8, d < E && (h += w[i++] << d, d += 8)), B += h & (1 << E) - 1, B > l) {
                    n.msg = "invalid distance too far back", b.mode = le;
                    break e;
                  }
                  if (h >>>= E, d -= E, E = s - c, B > E) {
                    if (E = B - E, E > o && b.sane) {
                      n.msg = "invalid distance too far back", b.mode = le;
                      break e;
                    }
                    if (S = 0, L = m, _ === 0) {
                      if (S += a - E, E < y) {
                        y -= E;
                        do
                          A[s++] = m[S++];
                        while (--E);
                        S = s - B, L = A;
                      }
                    } else if (_ < E) {
                      if (S += a + _ - E, E -= _, E < y) {
                        y -= E;
                        do
                          A[s++] = m[S++];
                        while (--E);
                        if (S = 0, _ < y) {
                          E = _, y -= E;
                          do
                            A[s++] = m[S++];
                          while (--E);
                          S = s - B, L = A;
                        }
                      }
                    } else if (S += _ - E, E < y) {
                      y -= E;
                      do
                        A[s++] = m[S++];
                      while (--E);
                      S = s - B, L = A;
                    }
                    for (; y > 2; )
                      A[s++] = L[S++], A[s++] = L[S++], A[s++] = L[S++], y -= 3;
                    y && (A[s++] = L[S++], y > 1 && (A[s++] = L[S++]));
                  } else {
                    S = s - B;
                    do
                      A[s++] = A[S++], A[s++] = A[S++], A[s++] = A[S++], y -= 3;
                    while (y > 2);
                    y && (A[s++] = A[S++], y > 1 && (A[s++] = A[S++]));
                  }
                } else if ((E & 64) === 0) {
                  N = I[(N & 65535) + (h & (1 << E) - 1)];
                  continue n;
                } else {
                  n.msg = "invalid distance code", b.mode = le;
                  break e;
                }
                break;
              }
          } else if ((E & 64) === 0) {
            N = C[(N & 65535) + (h & (1 << E) - 1)];
            continue t;
          } else if (E & 32) {
            b.mode = vn;
            break e;
          } else {
            n.msg = "invalid literal/length code", b.mode = le;
            break e;
          }
          break;
        }
    } while (i < r && s < f);
  y = d >> 3, i -= y, d -= y << 3, h &= (1 << d) - 1, n.next_in = i, n.next_out = s, n.avail_in = i < r ? 5 + (r - i) : 5 - (i - r), n.avail_out = s < f ? 257 + (f - s) : 257 - (s - f), b.hold = h, b.bits = d;
};
const ne = 15, Ye = 852, je = 592, $e = 0, pe = 1, Ze = 2, zn = new Uint16Array([
  /* Length codes 257..285 base */
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  13,
  15,
  17,
  19,
  23,
  27,
  31,
  35,
  43,
  51,
  59,
  67,
  83,
  99,
  115,
  131,
  163,
  195,
  227,
  258,
  0,
  0
]), Gn = new Uint8Array([
  /* Length codes 257..285 extra */
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  16,
  17,
  17,
  17,
  17,
  18,
  18,
  18,
  18,
  19,
  19,
  19,
  19,
  20,
  20,
  20,
  20,
  21,
  21,
  21,
  21,
  16,
  72,
  78
]), Hn = new Uint16Array([
  /* Distance codes 0..29 base */
  1,
  2,
  3,
  4,
  5,
  7,
  9,
  13,
  17,
  25,
  33,
  49,
  65,
  97,
  129,
  193,
  257,
  385,
  513,
  769,
  1025,
  1537,
  2049,
  3073,
  4097,
  6145,
  8193,
  12289,
  16385,
  24577,
  0,
  0
]), Vn = new Uint8Array([
  /* Distance codes 0..29 extra */
  16,
  16,
  16,
  16,
  17,
  17,
  18,
  18,
  19,
  19,
  20,
  20,
  21,
  21,
  22,
  22,
  23,
  23,
  24,
  24,
  25,
  25,
  26,
  26,
  27,
  27,
  28,
  28,
  29,
  29,
  64,
  64
]), Kn = (t, n, e, i, r, s, c, f) => {
  const l = f.bits;
  let a = 0, o = 0, _ = 0, m = 0, h = 0, d = 0, C = 0, I = 0, T = 0, O = 0, N, E, y, B, S, L = null, w;
  const A = new Uint16Array(ne + 1), b = new Uint16Array(ne + 1);
  let Y = null, he, ee, u;
  for (a = 0; a <= ne; a++)
    A[a] = 0;
  for (o = 0; o < i; o++)
    A[n[e + o]]++;
  for (h = l, m = ne; m >= 1 && A[m] === 0; m--)
    ;
  if (h > m && (h = m), m === 0)
    return r[s++] = 1 << 24 | 64 << 16 | 0, r[s++] = 1 << 24 | 64 << 16 | 0, f.bits = 1, 0;
  for (_ = 1; _ < m && A[_] === 0; _++)
    ;
  for (h < _ && (h = _), I = 1, a = 1; a <= ne; a++)
    if (I <<= 1, I -= A[a], I < 0)
      return -1;
  if (I > 0 && (t === $e || m !== 1))
    return -1;
  for (b[1] = 0, a = 1; a < ne; a++)
    b[a + 1] = b[a] + A[a];
  for (o = 0; o < i; o++)
    n[e + o] !== 0 && (c[b[n[e + o]]++] = o);
  if (t === $e ? (L = Y = c, w = 20) : t === pe ? (L = zn, Y = Gn, w = 257) : (L = Hn, Y = Vn, w = 0), O = 0, o = 0, a = _, S = s, d = h, C = 0, y = -1, T = 1 << h, B = T - 1, t === pe && T > Ye || t === Ze && T > je)
    return 1;
  for (; ; ) {
    he = a - C, c[o] + 1 < w ? (ee = 0, u = c[o]) : c[o] >= w ? (ee = Y[c[o] - w], u = L[c[o] - w]) : (ee = 96, u = 0), N = 1 << a - C, E = 1 << d, _ = E;
    do
      E -= N, r[S + (O >> C) + E] = he << 24 | ee << 16 | u | 0;
    while (E !== 0);
    for (N = 1 << a - 1; O & N; )
      N >>= 1;
    if (N !== 0 ? (O &= N - 1, O += N) : O = 0, o++, --A[a] === 0) {
      if (a === m)
        break;
      a = n[e + c[o]];
    }
    if (a > h && (O & B) !== y) {
      for (C === 0 && (C = h), S += _, d = a - C, I = 1 << d; d + C < m && (I -= A[d + C], !(I <= 0)); )
        d++, I <<= 1;
      if (T += 1 << d, t === pe && T > Ye || t === Ze && T > je)
        return 1;
      y = O & B, r[y] = h << 24 | d << 16 | S - s | 0;
    }
  }
  return O !== 0 && (r[S + O] = a - C << 24 | 64 << 16 | 0), f.bits = h, 0;
};
var oe = Kn;
const Yn = 0, kt = 1, vt = 2, {
  Z_FINISH: We,
  Z_BLOCK: jn,
  Z_TREES: Ee,
  Z_OK: q,
  Z_STREAM_END: $n,
  Z_NEED_DICT: Zn,
  Z_STREAM_ERROR: V,
  Z_DATA_ERROR: Ft,
  Z_MEM_ERROR: zt,
  Z_BUF_ERROR: Wn,
  Z_DEFLATED: Xe
} = Mt, Ie = 16180, Je = 16181, qe = 16182, Qe = 16183, et = 16184, tt = 16185, nt = 16186, it = 16187, st = 16188, rt = 16189, Se = 16190, j = 16191, be = 16192, at = 16193, Ne = 16194, ot = 16195, ft = 16196, ct = 16197, ht = 16198, de = 16199, ge = 16200, ut = 16201, lt = 16202, Et = 16203, dt = 16204, gt = 16205, we = 16206, _t = 16207, St = 16208, x = 16209, Gt = 16210, Ht = 16211, Xn = 852, Jn = 592, qn = 15, Qn = qn, mt = (t) => (t >>> 24 & 255) + (t >>> 8 & 65280) + ((t & 65280) << 8) + ((t & 255) << 24);
function ei() {
  this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new Uint16Array(320), this.work = new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
}
const Q = (t) => {
  if (!t)
    return 1;
  const n = t.state;
  return !n || n.strm !== t || n.mode < Ie || n.mode > Ht ? 1 : 0;
}, Vt = (t) => {
  if (Q(t))
    return V;
  const n = t.state;
  return t.total_in = t.total_out = n.total = 0, t.msg = "", n.wrap && (t.adler = n.wrap & 1), n.mode = Ie, n.last = 0, n.havedict = 0, n.flags = -1, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new Int32Array(Xn), n.distcode = n.distdyn = new Int32Array(Jn), n.sane = 1, n.back = -1, q;
}, Kt = (t) => {
  if (Q(t))
    return V;
  const n = t.state;
  return n.wsize = 0, n.whave = 0, n.wnext = 0, Vt(t);
}, Yt = (t, n) => {
  let e;
  if (Q(t))
    return V;
  const i = t.state;
  return n < 0 ? (e = 0, n = -n) : (e = (n >> 4) + 5, n < 48 && (n &= 15)), n && (n < 8 || n > 15) ? V : (i.window !== null && i.wbits !== n && (i.window = null), i.wrap = e, i.wbits = n, Kt(t));
}, jt = (t, n) => {
  if (!t)
    return V;
  const e = new ei();
  t.state = e, e.strm = t, e.window = null, e.mode = Ie;
  const i = Yt(t, n);
  return i !== q && (t.state = null), i;
}, ti = (t) => jt(t, Qn);
let At = !0, Ce, Oe;
const ni = (t) => {
  if (At) {
    Ce = new Int32Array(512), Oe = new Int32Array(32);
    let n = 0;
    for (; n < 144; )
      t.lens[n++] = 8;
    for (; n < 256; )
      t.lens[n++] = 9;
    for (; n < 280; )
      t.lens[n++] = 7;
    for (; n < 288; )
      t.lens[n++] = 8;
    for (oe(kt, t.lens, 0, 288, Ce, 0, t.work, { bits: 9 }), n = 0; n < 32; )
      t.lens[n++] = 5;
    oe(vt, t.lens, 0, 32, Oe, 0, t.work, { bits: 5 }), At = !1;
  }
  t.lencode = Ce, t.lenbits = 9, t.distcode = Oe, t.distbits = 5;
}, $t = (t, n, e, i) => {
  let r;
  const s = t.state;
  return s.window === null && (s.wsize = 1 << s.wbits, s.wnext = 0, s.whave = 0, s.window = new Uint8Array(s.wsize)), i >= s.wsize ? (s.window.set(n.subarray(e - s.wsize, e), 0), s.wnext = 0, s.whave = s.wsize) : (r = s.wsize - s.wnext, r > i && (r = i), s.window.set(n.subarray(e - i, e - i + r), s.wnext), i -= r, i ? (s.window.set(n.subarray(e - i, e), 0), s.wnext = i, s.whave = s.wsize) : (s.wnext += r, s.wnext === s.wsize && (s.wnext = 0), s.whave < s.wsize && (s.whave += r))), 0;
}, ii = (t, n) => {
  let e, i, r, s, c, f, l, a, o, _, m, h, d, C, I = 0, T, O, N, E, y, B, S, L;
  const w = new Uint8Array(4);
  let A, b;
  const Y = (
    /* permutation of code lengths */
    new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
  );
  if (Q(t) || !t.output || !t.input && t.avail_in !== 0)
    return V;
  e = t.state, e.mode === j && (e.mode = be), c = t.next_out, r = t.output, l = t.avail_out, s = t.next_in, i = t.input, f = t.avail_in, a = e.hold, o = e.bits, _ = f, m = l, L = q;
  e:
    for (; ; )
      switch (e.mode) {
        case Ie:
          if (e.wrap === 0) {
            e.mode = be;
            break;
          }
          for (; o < 16; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if (e.wrap & 2 && a === 35615) {
            e.wbits === 0 && (e.wbits = 15), e.check = 0, w[0] = a & 255, w[1] = a >>> 8 & 255, e.check = K(e.check, w, 2, 0), a = 0, o = 0, e.mode = Je;
            break;
          }
          if (e.head && (e.head.done = !1), !(e.wrap & 1) || /* check if zlib header allowed */
          (((a & 255) << 8) + (a >> 8)) % 31) {
            t.msg = "incorrect header check", e.mode = x;
            break;
          }
          if ((a & 15) !== Xe) {
            t.msg = "unknown compression method", e.mode = x;
            break;
          }
          if (a >>>= 4, o -= 4, S = (a & 15) + 8, e.wbits === 0 && (e.wbits = S), S > 15 || S > e.wbits) {
            t.msg = "invalid window size", e.mode = x;
            break;
          }
          e.dmax = 1 << e.wbits, e.flags = 0, t.adler = e.check = 1, e.mode = a & 512 ? rt : j, a = 0, o = 0;
          break;
        case Je:
          for (; o < 16; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if (e.flags = a, (e.flags & 255) !== Xe) {
            t.msg = "unknown compression method", e.mode = x;
            break;
          }
          if (e.flags & 57344) {
            t.msg = "unknown header flags set", e.mode = x;
            break;
          }
          e.head && (e.head.text = a >> 8 & 1), e.flags & 512 && e.wrap & 4 && (w[0] = a & 255, w[1] = a >>> 8 & 255, e.check = K(e.check, w, 2, 0)), a = 0, o = 0, e.mode = qe;
        /* falls through */
        case qe:
          for (; o < 32; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          e.head && (e.head.time = a), e.flags & 512 && e.wrap & 4 && (w[0] = a & 255, w[1] = a >>> 8 & 255, w[2] = a >>> 16 & 255, w[3] = a >>> 24 & 255, e.check = K(e.check, w, 4, 0)), a = 0, o = 0, e.mode = Qe;
        /* falls through */
        case Qe:
          for (; o < 16; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          e.head && (e.head.xflags = a & 255, e.head.os = a >> 8), e.flags & 512 && e.wrap & 4 && (w[0] = a & 255, w[1] = a >>> 8 & 255, e.check = K(e.check, w, 2, 0)), a = 0, o = 0, e.mode = et;
        /* falls through */
        case et:
          if (e.flags & 1024) {
            for (; o < 16; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            e.length = a, e.head && (e.head.extra_len = a), e.flags & 512 && e.wrap & 4 && (w[0] = a & 255, w[1] = a >>> 8 & 255, e.check = K(e.check, w, 2, 0)), a = 0, o = 0;
          } else e.head && (e.head.extra = null);
          e.mode = tt;
        /* falls through */
        case tt:
          if (e.flags & 1024 && (h = e.length, h > f && (h = f), h && (e.head && (S = e.head.extra_len - e.length, e.head.extra || (e.head.extra = new Uint8Array(e.head.extra_len)), e.head.extra.set(
            i.subarray(
              s,
              // extra field is limited to 65536 bytes
              // - no need for additional size check
              s + h
            ),
            /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
            S
          )), e.flags & 512 && e.wrap & 4 && (e.check = K(e.check, i, h, s)), f -= h, s += h, e.length -= h), e.length))
            break e;
          e.length = 0, e.mode = nt;
        /* falls through */
        case nt:
          if (e.flags & 2048) {
            if (f === 0)
              break e;
            h = 0;
            do
              S = i[s + h++], e.head && S && e.length < 65536 && (e.head.name += String.fromCharCode(S));
            while (S && h < f);
            if (e.flags & 512 && e.wrap & 4 && (e.check = K(e.check, i, h, s)), f -= h, s += h, S)
              break e;
          } else e.head && (e.head.name = null);
          e.length = 0, e.mode = it;
        /* falls through */
        case it:
          if (e.flags & 4096) {
            if (f === 0)
              break e;
            h = 0;
            do
              S = i[s + h++], e.head && S && e.length < 65536 && (e.head.comment += String.fromCharCode(S));
            while (S && h < f);
            if (e.flags & 512 && e.wrap & 4 && (e.check = K(e.check, i, h, s)), f -= h, s += h, S)
              break e;
          } else e.head && (e.head.comment = null);
          e.mode = st;
        /* falls through */
        case st:
          if (e.flags & 512) {
            for (; o < 16; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            if (e.wrap & 4 && a !== (e.check & 65535)) {
              t.msg = "header crc mismatch", e.mode = x;
              break;
            }
            a = 0, o = 0;
          }
          e.head && (e.head.hcrc = e.flags >> 9 & 1, e.head.done = !0), t.adler = e.check = 0, e.mode = j;
          break;
        case rt:
          for (; o < 32; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          t.adler = e.check = mt(a), a = 0, o = 0, e.mode = Se;
        /* falls through */
        case Se:
          if (e.havedict === 0)
            return t.next_out = c, t.avail_out = l, t.next_in = s, t.avail_in = f, e.hold = a, e.bits = o, Zn;
          t.adler = e.check = 1, e.mode = j;
        /* falls through */
        case j:
          if (n === jn || n === Ee)
            break e;
        /* falls through */
        case be:
          if (e.last) {
            a >>>= o & 7, o -= o & 7, e.mode = we;
            break;
          }
          for (; o < 3; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          switch (e.last = a & 1, a >>>= 1, o -= 1, a & 3) {
            case 0:
              e.mode = at;
              break;
            case 1:
              if (ni(e), e.mode = de, n === Ee) {
                a >>>= 2, o -= 2;
                break e;
              }
              break;
            case 2:
              e.mode = ft;
              break;
            case 3:
              t.msg = "invalid block type", e.mode = x;
          }
          a >>>= 2, o -= 2;
          break;
        case at:
          for (a >>>= o & 7, o -= o & 7; o < 32; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if ((a & 65535) !== (a >>> 16 ^ 65535)) {
            t.msg = "invalid stored block lengths", e.mode = x;
            break;
          }
          if (e.length = a & 65535, a = 0, o = 0, e.mode = Ne, n === Ee)
            break e;
        /* falls through */
        case Ne:
          e.mode = ot;
        /* falls through */
        case ot:
          if (h = e.length, h) {
            if (h > f && (h = f), h > l && (h = l), h === 0)
              break e;
            r.set(i.subarray(s, s + h), c), f -= h, s += h, l -= h, c += h, e.length -= h;
            break;
          }
          e.mode = j;
          break;
        case ft:
          for (; o < 14; ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if (e.nlen = (a & 31) + 257, a >>>= 5, o -= 5, e.ndist = (a & 31) + 1, a >>>= 5, o -= 5, e.ncode = (a & 15) + 4, a >>>= 4, o -= 4, e.nlen > 286 || e.ndist > 30) {
            t.msg = "too many length or distance symbols", e.mode = x;
            break;
          }
          e.have = 0, e.mode = ct;
        /* falls through */
        case ct:
          for (; e.have < e.ncode; ) {
            for (; o < 3; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            e.lens[Y[e.have++]] = a & 7, a >>>= 3, o -= 3;
          }
          for (; e.have < 19; )
            e.lens[Y[e.have++]] = 0;
          if (e.lencode = e.lendyn, e.lenbits = 7, A = { bits: e.lenbits }, L = oe(Yn, e.lens, 0, 19, e.lencode, 0, e.work, A), e.lenbits = A.bits, L) {
            t.msg = "invalid code lengths set", e.mode = x;
            break;
          }
          e.have = 0, e.mode = ht;
        /* falls through */
        case ht:
          for (; e.have < e.nlen + e.ndist; ) {
            for (; I = e.lencode[a & (1 << e.lenbits) - 1], T = I >>> 24, O = I >>> 16 & 255, N = I & 65535, !(T <= o); ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            if (N < 16)
              a >>>= T, o -= T, e.lens[e.have++] = N;
            else {
              if (N === 16) {
                for (b = T + 2; o < b; ) {
                  if (f === 0)
                    break e;
                  f--, a += i[s++] << o, o += 8;
                }
                if (a >>>= T, o -= T, e.have === 0) {
                  t.msg = "invalid bit length repeat", e.mode = x;
                  break;
                }
                S = e.lens[e.have - 1], h = 3 + (a & 3), a >>>= 2, o -= 2;
              } else if (N === 17) {
                for (b = T + 3; o < b; ) {
                  if (f === 0)
                    break e;
                  f--, a += i[s++] << o, o += 8;
                }
                a >>>= T, o -= T, S = 0, h = 3 + (a & 7), a >>>= 3, o -= 3;
              } else {
                for (b = T + 7; o < b; ) {
                  if (f === 0)
                    break e;
                  f--, a += i[s++] << o, o += 8;
                }
                a >>>= T, o -= T, S = 0, h = 11 + (a & 127), a >>>= 7, o -= 7;
              }
              if (e.have + h > e.nlen + e.ndist) {
                t.msg = "invalid bit length repeat", e.mode = x;
                break;
              }
              for (; h--; )
                e.lens[e.have++] = S;
            }
          }
          if (e.mode === x)
            break;
          if (e.lens[256] === 0) {
            t.msg = "invalid code -- missing end-of-block", e.mode = x;
            break;
          }
          if (e.lenbits = 9, A = { bits: e.lenbits }, L = oe(kt, e.lens, 0, e.nlen, e.lencode, 0, e.work, A), e.lenbits = A.bits, L) {
            t.msg = "invalid literal/lengths set", e.mode = x;
            break;
          }
          if (e.distbits = 6, e.distcode = e.distdyn, A = { bits: e.distbits }, L = oe(vt, e.lens, e.nlen, e.ndist, e.distcode, 0, e.work, A), e.distbits = A.bits, L) {
            t.msg = "invalid distances set", e.mode = x;
            break;
          }
          if (e.mode = de, n === Ee)
            break e;
        /* falls through */
        case de:
          e.mode = ge;
        /* falls through */
        case ge:
          if (f >= 6 && l >= 258) {
            t.next_out = c, t.avail_out = l, t.next_in = s, t.avail_in = f, e.hold = a, e.bits = o, Fn(t, m), c = t.next_out, r = t.output, l = t.avail_out, s = t.next_in, i = t.input, f = t.avail_in, a = e.hold, o = e.bits, e.mode === j && (e.back = -1);
            break;
          }
          for (e.back = 0; I = e.lencode[a & (1 << e.lenbits) - 1], T = I >>> 24, O = I >>> 16 & 255, N = I & 65535, !(T <= o); ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if (O && (O & 240) === 0) {
            for (E = T, y = O, B = N; I = e.lencode[B + ((a & (1 << E + y) - 1) >> E)], T = I >>> 24, O = I >>> 16 & 255, N = I & 65535, !(E + T <= o); ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            a >>>= E, o -= E, e.back += E;
          }
          if (a >>>= T, o -= T, e.back += T, e.length = N, O === 0) {
            e.mode = gt;
            break;
          }
          if (O & 32) {
            e.back = -1, e.mode = j;
            break;
          }
          if (O & 64) {
            t.msg = "invalid literal/length code", e.mode = x;
            break;
          }
          e.extra = O & 15, e.mode = ut;
        /* falls through */
        case ut:
          if (e.extra) {
            for (b = e.extra; o < b; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            e.length += a & (1 << e.extra) - 1, a >>>= e.extra, o -= e.extra, e.back += e.extra;
          }
          e.was = e.length, e.mode = lt;
        /* falls through */
        case lt:
          for (; I = e.distcode[a & (1 << e.distbits) - 1], T = I >>> 24, O = I >>> 16 & 255, N = I & 65535, !(T <= o); ) {
            if (f === 0)
              break e;
            f--, a += i[s++] << o, o += 8;
          }
          if ((O & 240) === 0) {
            for (E = T, y = O, B = N; I = e.distcode[B + ((a & (1 << E + y) - 1) >> E)], T = I >>> 24, O = I >>> 16 & 255, N = I & 65535, !(E + T <= o); ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            a >>>= E, o -= E, e.back += E;
          }
          if (a >>>= T, o -= T, e.back += T, O & 64) {
            t.msg = "invalid distance code", e.mode = x;
            break;
          }
          e.offset = N, e.extra = O & 15, e.mode = Et;
        /* falls through */
        case Et:
          if (e.extra) {
            for (b = e.extra; o < b; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            e.offset += a & (1 << e.extra) - 1, a >>>= e.extra, o -= e.extra, e.back += e.extra;
          }
          if (e.offset > e.dmax) {
            t.msg = "invalid distance too far back", e.mode = x;
            break;
          }
          e.mode = dt;
        /* falls through */
        case dt:
          if (l === 0)
            break e;
          if (h = m - l, e.offset > h) {
            if (h = e.offset - h, h > e.whave && e.sane) {
              t.msg = "invalid distance too far back", e.mode = x;
              break;
            }
            h > e.wnext ? (h -= e.wnext, d = e.wsize - h) : d = e.wnext - h, h > e.length && (h = e.length), C = e.window;
          } else
            C = r, d = c - e.offset, h = e.length;
          h > l && (h = l), l -= h, e.length -= h;
          do
            r[c++] = C[d++];
          while (--h);
          e.length === 0 && (e.mode = ge);
          break;
        case gt:
          if (l === 0)
            break e;
          r[c++] = e.length, l--, e.mode = ge;
          break;
        case we:
          if (e.wrap) {
            for (; o < 32; ) {
              if (f === 0)
                break e;
              f--, a |= i[s++] << o, o += 8;
            }
            if (m -= l, t.total_out += m, e.total += m, e.wrap & 4 && m && (t.adler = e.check = /*UPDATE_CHECK(state.check, put - _out, _out);*/
            e.flags ? K(e.check, r, m, c - m) : Ue(e.check, r, m, c - m)), m = l, e.wrap & 4 && (e.flags ? a : mt(a)) !== e.check) {
              t.msg = "incorrect data check", e.mode = x;
              break;
            }
            a = 0, o = 0;
          }
          e.mode = _t;
        /* falls through */
        case _t:
          if (e.wrap && e.flags) {
            for (; o < 32; ) {
              if (f === 0)
                break e;
              f--, a += i[s++] << o, o += 8;
            }
            if (e.wrap & 4 && a !== (e.total & 4294967295)) {
              t.msg = "incorrect length check", e.mode = x;
              break;
            }
            a = 0, o = 0;
          }
          e.mode = St;
        /* falls through */
        case St:
          L = $n;
          break e;
        case x:
          L = Ft;
          break e;
        case Gt:
          return zt;
        case Ht:
        /* falls through */
        default:
          return V;
      }
  return t.next_out = c, t.avail_out = l, t.next_in = s, t.avail_in = f, e.hold = a, e.bits = o, (e.wsize || m !== t.avail_out && e.mode < x && (e.mode < we || n !== We)) && $t(t, t.output, t.next_out, m - t.avail_out), _ -= t.avail_in, m -= t.avail_out, t.total_in += _, t.total_out += m, e.total += m, e.wrap & 4 && m && (t.adler = e.check = /*UPDATE_CHECK(state.check, strm.next_out - _out, _out);*/
  e.flags ? K(e.check, r, m, t.next_out - m) : Ue(e.check, r, m, t.next_out - m)), t.data_type = e.bits + (e.last ? 64 : 0) + (e.mode === j ? 128 : 0) + (e.mode === de || e.mode === Ne ? 256 : 0), (_ === 0 && m === 0 || n === We) && L === q && (L = Wn), L;
}, si = (t) => {
  if (Q(t))
    return V;
  let n = t.state;
  return n.window && (n.window = null), t.state = null, q;
}, ri = (t, n) => {
  if (Q(t))
    return V;
  const e = t.state;
  return (e.wrap & 2) === 0 ? V : (e.head = n, n.done = !1, q);
}, ai = (t, n) => {
  const e = n.length;
  let i, r, s;
  return Q(t) || (i = t.state, i.wrap !== 0 && i.mode !== Se) ? V : i.mode === Se && (r = 1, r = Ue(r, n, e, 0), r !== i.check) ? Ft : (s = $t(t, n, e, e), s ? (i.mode = Gt, zt) : (i.havedict = 1, q));
};
var oi = Kt, fi = Yt, ci = Vt, hi = ti, ui = jt, li = ii, Ei = si, di = ri, gi = ai, _i = "pako inflate (from Nodeca project)", $ = {
  inflateReset: oi,
  inflateReset2: fi,
  inflateResetKeep: ci,
  inflateInit: hi,
  inflateInit2: ui,
  inflate: li,
  inflateEnd: Ei,
  inflateGetHeader: di,
  inflateSetDictionary: gi,
  inflateInfo: _i
};
function Si() {
  this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
}
var mi = Si;
const Zt = Object.prototype.toString, {
  Z_NO_FLUSH: Ai,
  Z_FINISH: Ii,
  Z_OK: ce,
  Z_STREAM_END: ye,
  Z_NEED_DICT: De,
  Z_STREAM_ERROR: Ti,
  Z_DATA_ERROR: It,
  Z_MEM_ERROR: pi
} = Mt;
function Te(t) {
  this.options = Bt.assign({
    chunkSize: 1024 * 64,
    windowBits: 15,
    to: ""
  }, t || {});
  const n = this.options;
  n.raw && n.windowBits >= 0 && n.windowBits < 16 && (n.windowBits = -n.windowBits, n.windowBits === 0 && (n.windowBits = -15)), n.windowBits >= 0 && n.windowBits < 16 && !(t && t.windowBits) && (n.windowBits += 32), n.windowBits > 15 && n.windowBits < 48 && (n.windowBits & 15) === 0 && (n.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new kn(), this.strm.avail_out = 0;
  let e = $.inflateInit2(
    this.strm,
    n.windowBits
  );
  if (e !== ce)
    throw new Error(Me[e]);
  if (this.header = new mi(), $.inflateGetHeader(this.strm, this.header), n.dictionary && (typeof n.dictionary == "string" ? n.dictionary = Be.string2buf(n.dictionary) : Zt.call(n.dictionary) === "[object ArrayBuffer]" && (n.dictionary = new Uint8Array(n.dictionary)), n.raw && (e = $.inflateSetDictionary(this.strm, n.dictionary), e !== ce)))
    throw new Error(Me[e]);
}
Te.prototype.push = function(t, n) {
  const e = this.strm, i = this.options.chunkSize, r = this.options.dictionary;
  let s, c, f;
  if (this.ended) return !1;
  for (n === ~~n ? c = n : c = n === !0 ? Ii : Ai, Zt.call(t) === "[object ArrayBuffer]" ? e.input = new Uint8Array(t) : e.input = t, e.next_in = 0, e.avail_in = e.input.length; ; ) {
    for (e.avail_out === 0 && (e.output = new Uint8Array(i), e.next_out = 0, e.avail_out = i), s = $.inflate(e, c), s === De && r && (s = $.inflateSetDictionary(e, r), s === ce ? s = $.inflate(e, c) : s === It && (s = De)); e.avail_in > 0 && s === ye && e.state.wrap > 0 && t[e.next_in] !== 0; )
      $.inflateReset(e), s = $.inflate(e, c);
    switch (s) {
      case Ti:
      case It:
      case De:
      case pi:
        return this.onEnd(s), this.ended = !0, !1;
    }
    if (f = e.avail_out, e.next_out && (e.avail_out === 0 || s === ye))
      if (this.options.to === "string") {
        let l = Be.utf8border(e.output, e.next_out), a = e.next_out - l, o = Be.buf2string(e.output, l);
        e.next_out = a, e.avail_out = i - a, a && e.output.set(e.output.subarray(l, l + a), 0), this.onData(o);
      } else
        this.onData(e.output.length === e.next_out ? e.output : e.output.subarray(0, e.next_out));
    if (!(s === ce && f === 0)) {
      if (s === ye)
        return s = $.inflateEnd(this.strm), this.onEnd(s), this.ended = !0, !0;
      if (e.avail_in === 0) break;
    }
  }
  return !0;
};
Te.prototype.onData = function(t) {
  this.chunks.push(t);
};
Te.prototype.onEnd = function(t) {
  t === ce && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = Bt.flattenChunks(this.chunks)), this.chunks = [], this.err = t, this.msg = this.strm.msg;
};
function bi(t, n) {
  const e = new Te(n);
  if (e.push(t), e.err) throw e.msg || Me[e.err];
  return e.result;
}
var Ni = bi, wi = {
  inflate: Ni
};
const { inflate: Ci } = wi;
var Oi = Ci;
const yi = "local-lab-dsa-runtimes-v0.1.0";
function Di(t) {
  return Array.from(new Uint8Array(t)).map((n) => n.toString(16).padStart(2, "0")).join("");
}
async function Tt(t, n) {
  if (!globalThis.crypto?.subtle)
    throw new Error("Web Crypto is required to verify runtime assets.");
  const e = Di(await crypto.subtle.digest("SHA-256", t));
  if (e !== n.toLowerCase())
    throw new Error(`Runtime asset integrity check failed. Expected ${n} but received ${e}.`);
}
async function me(t, n) {
  const e = "caches" in globalThis ? await caches.open(yi) : null, i = e ? await e.match(t) : void 0;
  if (i) {
    const c = await i.arrayBuffer();
    return await Tt(c, n), c;
  }
  const r = await fetch(t, { mode: "cors" });
  if (!r.ok)
    throw new Error(`Unable to download runtime asset: ${r.status} ${r.statusText}`);
  const s = await r.arrayBuffer();
  return await Tt(s, n), e && await e.put(
    t,
    new Response(s.slice(0), {
      headers: { "content-type": r.headers.get("content-type") ?? "application/octet-stream" }
    })
  ), s;
}
function pt(t, n) {
  return URL.createObjectURL(new Blob([t], { type: n }));
}
async function Ri(t) {
  let n;
  try {
    n = Oi(new Uint8Array(t));
  } catch {
    n = new Uint8Array(t);
  }
  const e = {}, i = await ke.extract(n);
  for (const r of i.entries) {
    if (!r.isFile() || !r.content) continue;
    const s = r.fileName.startsWith("/") ? r.fileName : `/${r.fileName}`, c = new Date(r.lastModified);
    e[s] = {
      path: s,
      mode: "binary",
      content: r.content,
      timestamps: { access: c, modification: c, change: c }
    };
  }
  return e;
}
const Li = () => {
  const t = /* @__PURE__ */ new Date();
  return { access: t, modification: t, change: t };
};
let bt;
async function xi() {
  return bt ??= me(
    Z.cppFileSystem.url,
    Z.cppFileSystem.sha256
  ).then(Ri), bt;
}
async function Nt(t, n, e, i) {
  let r = "", s = "";
  const f = await new Dt(t, {
    args: [n, ...e],
    fs: i,
    stdout: (l) => {
      r += l;
    },
    stderr: (l) => {
      s += l;
    }
  }).start();
  return { fs: f.fs, exitCode: f.exitCode, stdout: r, stderr: s };
}
class Ui {
  host;
  programUrl;
  started = !1;
  stdout = "";
  stderr = "";
  constructor(n, e = {}) {
    this.programUrl = URL.createObjectURL(
      new Blob([new Uint8Array(n)], { type: "application/wasm" })
    ), this.host = new Dt(this.programUrl, {
      args: ["program"],
      fs: {},
      isTTY: !0,
      stdout: (i) => {
        this.stdout += i, e.stdout?.(i);
      },
      stderr: (i) => {
        this.stderr += i, e.stderr?.(i);
      }
    });
  }
  async start() {
    if (this.started) throw new Error("This C++ session has already started.");
    this.started = !0;
    try {
      return { exitCode: (await this.host.start()).exitCode, stdout: this.stdout, stderr: this.stderr };
    } finally {
      URL.revokeObjectURL(this.programUrl);
    }
  }
  async writeInput(n) {
    if (!this.started) throw new Error("Start the C++ session before writing input.");
    await this.host.pushStdin(n);
  }
  async writeLine(n) {
    await this.writeInput(`${n}
`);
  }
  async closeInput() {
    if (!this.started) throw new Error("Start the C++ session before closing input.");
    await this.host.pushEOF();
  }
  stop() {
    this.host.kill();
  }
}
async function Mi(t, n = {}) {
  if (typeof SharedArrayBuffer > "u" || !globalThis.crossOriginIsolated)
    throw new Error(
      "C++ requires a cross-origin isolated page. Serve it with COOP: same-origin and COEP: require-corp headers."
    );
  const [e, i, r] = await Promise.all([
    xi(),
    me(Z.clang.url, Z.clang.sha256),
    me(Z.linker.url, Z.linker.sha256)
  ]), s = {
    ...e,
    "/program.cpp": {
      path: "/program.cpp",
      mode: "string",
      content: t,
      timestamps: Li()
    }
  }, c = pt(i, "application/wasm"), f = pt(r, "application/wasm");
  try {
    const l = await Nt(c, "clang", [
      "-cc1",
      "-emit-obj",
      "-disable-free",
      "-std=c++17",
      "-isysroot",
      "/sys",
      "-internal-isystem",
      "/sys/include/c++/v1",
      "-internal-isystem",
      "/sys/include",
      "-internal-isystem",
      "/sys/lib/clang/8.0.1/include",
      "-ferror-limit",
      "20",
      "-fmessage-length",
      "120",
      "-O2",
      "-o",
      "/program.o",
      "-x",
      "c++",
      "/program.cpp"
    ], s);
    if (n.stdout?.(l.stdout), n.stderr?.(l.stderr), l.exitCode !== 0)
      throw new Re("C++ compilation failed.", l.stderr || l.stdout);
    const a = await Nt(f, "wasm-ld", [
      "--no-threads",
      "--export-dynamic",
      "-z",
      "stack-size=8388608",
      "-L/sys/lib/wasm32-wasi",
      "/sys/lib/wasm32-wasi/crt1.o",
      "/program.o",
      "-lc",
      "-lc++",
      "-lc++abi",
      "-o",
      "/program.wasm"
    ], l.fs);
    if (n.stdout?.(a.stdout), n.stderr?.(a.stderr), a.exitCode !== 0)
      throw new Re("C++ linking failed.", a.stderr || a.stdout);
    const o = a.fs["/program.wasm"];
    if (!o || o.mode !== "binary")
      throw new Error("The C++ linker did not produce a WebAssembly program.");
    return new Ui(o.content, n);
  } finally {
    URL.revokeObjectURL(c), URL.revokeObjectURL(f);
  }
}
async function Gi(t, n = "", e = {}) {
  const i = await Mi(t, e), r = i.start();
  return n && await i.writeInput(n), await i.closeInput(), r;
}
const wt = new TextEncoder();
let Ct;
function Bi(t) {
  const n = document.querySelector(`script[src="${t}"]`);
  return n?.dataset.loaded === "true" ? Promise.resolve() : new Promise((e, i) => {
    const r = n ?? document.createElement("script");
    r.src = t, r.async = !0, r.addEventListener("load", () => {
      r.dataset.loaded = "true", e();
    }, { once: !0 }), r.addEventListener("error", () => i(new Error(`Unable to load ${t}`)), { once: !0 }), n || document.head.append(r);
  });
}
async function Pi() {
  return Ct ??= (async () => {
    await Bi(Qt.scriptUrl), await window.cheerpjInit({ status: "none" });
    let t = document.getElementById("local-lab-java-display");
    t || (t = document.createElement("div"), t.id = "local-lab-java-display", t.hidden = !0, document.body.append(t), window.cheerpjCreateDisplay(1, 1, t));
    const n = await me(Z.javaTools.url, Z.javaTools.sha256);
    window.cheerpjAddStringFile("/str/local-lab-tools.jar", new Uint8Array(n));
  })(), Ct;
}
function ki(t) {
  let n = document.getElementById("console");
  n || (n = document.createElement("pre"), n.id = "console", n.hidden = !0, document.body.append(n)), n.textContent = "";
  let e = "";
  const i = new MutationObserver(() => {
    const r = n?.textContent ?? "", s = r.slice(e.length);
    e = r, s && t.stdout?.(s);
  });
  return i.observe(n, { childList: !0, characterData: !0, subtree: !0 }), { element: n, observer: i, stdout: () => e || n?.textContent || "" };
}
function vi(t) {
  const n = t.match(/public\s+(?:final\s+)?class\s+([A-Za-z_$][\w$]*)/), e = t.match(/class\s+([A-Za-z_$][\w$]*)/), i = n?.[1] ?? e?.[1] ?? "Main", r = t.match(/package\s+([\w.]+)\s*;/)?.[1];
  return {
    className: r ? `${r}.${i}` : i,
    fileName: `${i}.java`
  };
}
const Fi = `
import java.io.ByteArrayInputStream;
import java.lang.reflect.InvocationTargetException;
import java.nio.charset.StandardCharsets;

public final class LocalLabRunner {
  public static void main(String[] args) throws Throwable {
    System.setIn(new ByteArrayInputStream(args[1].getBytes(StandardCharsets.UTF_8)));
    try {
      Class.forName(args[0]).getMethod("main", String[].class).invoke(null, (Object) new String[0]);
    } catch (InvocationTargetException error) {
      throw error.getCause();
    }
  }
}
`;
async function Hi(t, n = "", e = {}) {
  await Pi();
  const i = ki(e), { className: r, fileName: s } = vi(t), c = "/str/local-lab-tools.jar:/files/";
  window.cheerpjAddStringFile(`/str/${s}`, wt.encode(t)), window.cheerpjAddStringFile("/str/LocalLabRunner.java", wt.encode(Fi));
  try {
    if (await window.cheerpjRunMain(
      "com.sun.tools.javac.Main",
      c,
      `/str/${s}`,
      "/str/LocalLabRunner.java",
      "-d",
      "/files/",
      "-Xlint"
    ) !== 0)
      throw new Re("Java compilation failed.", i.stdout());
    return { exitCode: await window.cheerpjRunMain("LocalLabRunner", c, r, n), stdout: i.stdout(), stderr: "" };
  } finally {
    i.observer.disconnect();
  }
}
let Ot;
async function zi() {
  return Ot ??= new Promise((t, n) => {
    const e = () => window.loadPyodide({ indexURL: ve.indexUrl }).then(t, n);
    if (window.loadPyodide) return void e();
    const i = document.createElement("script");
    i.src = ve.scriptUrl, i.onload = e, i.onerror = () => n(new Error("Unable to load Pyodide.")), document.head.append(i);
  }), Ot;
}
async function Vi(t, n = "", e = {}) {
  const i = await zi();
  let r = "", s = "", c = !1;
  i.setStdout({ batched: (f) => {
    r += `${f}
`, e.stdout?.(`${f}
`);
  } }), i.setStderr({ batched: (f) => {
    s += `${f}
`, e.stderr?.(`${f}
`);
  } }), i.setStdin({
    isatty: !0,
    stdin: () => c ? null : (c = !0, n)
  });
  try {
    return await i.runPythonAsync(t), { exitCode: 0, stdout: r, stderr: s };
  } catch (f) {
    const l = f instanceof Error ? f.message : String(f);
    return s += `${l}
`, e.stderr?.(`${l}
`), { exitCode: 1, stdout: r, stderr: s };
  }
}
async function Ki(t, n = "", e = {}, i = 5e3) {
  const r = `
    const lines = ${JSON.stringify(n.split(/\r?\n/))};
    let inputIndex = 0;
    const write = (channel, values) => postMessage({ channel, text: values.map(String).join(" ") + "\\n" });
    console.log = (...values) => write("stdout", values);
    console.info = (...values) => write("stdout", values);
    console.warn = (...values) => write("stderr", values);
    console.error = (...values) => write("stderr", values);
    self.prompt = () => lines[inputIndex++] ?? null;
    Promise.resolve().then(() => { ${t}
 }).then(
      () => postMessage({ channel: "exit", code: 0 }),
      (error) => { write("stderr", [error?.stack ?? error]); postMessage({ channel: "exit", code: 1 }); }
    );
  `, s = URL.createObjectURL(new Blob([r], { type: "text/javascript" }));
  return new Promise((c) => {
    const f = new Worker(s);
    let l = "", a = "";
    const o = setTimeout(() => {
      f.terminate(), URL.revokeObjectURL(s);
      const _ = `Execution stopped after ${i}ms.
`;
      a += _, e.stderr?.(_), c({ exitCode: 124, stdout: l, stderr: a });
    }, i);
    f.onmessage = (_) => {
      _.data.channel === "stdout" && _.data.text ? (l += _.data.text, e.stdout?.(_.data.text)) : _.data.channel === "stderr" && _.data.text ? (a += _.data.text, e.stderr?.(_.data.text)) : _.data.channel === "exit" && (clearTimeout(o), f.terminate(), URL.revokeObjectURL(s), c({ exitCode: _.data.code ?? 0, stdout: l, stderr: a }));
    };
  });
}
function Yi(t, n) {
  const e = document.createElement("iframe");
  return e.sandbox.add("allow-scripts", "allow-forms", "allow-modals"), e.srcdoc = t, e.title = "HTML preview", e.style.width = "100%", e.style.height = "100%", e.style.border = "0", n.replaceChildren(e), {
    iframe: e,
    destroy() {
      e.remove();
    }
  };
}
export {
  Z as ASSETS,
  Qt as CHEERPJ,
  Re as CompilationError,
  Ui as CppSession,
  ve as PYODIDE,
  ue as RAW_BASE_URL,
  qt as RELEASE_REF,
  Wt as VERSION,
  Mi as compileCpp,
  Yi as mountHtmlPreview,
  Gi as runCpp,
  Hi as runJava,
  Ki as runJavaScript,
  Vi as runPython
};
