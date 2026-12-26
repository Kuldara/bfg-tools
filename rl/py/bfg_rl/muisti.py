"""Muistivaraus (commit) koulutusajolle Windowsissa.

Tausta (19.–21.10.2026): koneen varattavan muistin katto on RAM + sivutustiedosto = 35,9 Gt, ja tyopoytaohjelmat varaavat siita
15–28 Gt. Kun katto tayttyi, koulutuksen 100–150 Mt:n taulukoiden varaus epaonnistui (E4 kaatui, E5:ssa 24 hylattya iteraatiota),
vaikka fyysista muistia oli vapaana 10–14 Gt. Kayttaja antoi luvan pitaa ajon ajaan varattuna enintaan 10 Gt.

Ratkaisu: CommitReserve varaa VirtualAllocilla (MEM_RESERVE | MEM_COMMIT) puskurin, jota ei kosketa. Windows laskee sen
prosessin commitiin, mutta fyysista RAM:ia se ei kuluta. Juuri ennen muistia vaativaa vaihetta (trajektorien lataus ja
PPO-paivitys) puskuri vapautetaan ja sama tila otetaan heti kayttoon; vaiheen jalkeen puskuri varataan uudelleen. Nain ajon
commit pysyy koko ajan suunnilleen vakiona, eivatka muut ohjelmat ehdi viedä tilaa valista.

Muilla kayttojarjestelmilla varaus on tyhja toiminto.
"""
from __future__ import annotations

import ctypes
import gc
import sys

_GT = 1 << 30
_IS_WIN = sys.platform == "win32"

if _IS_WIN:
    from ctypes import wintypes

    _k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    _k32.VirtualAlloc.restype = wintypes.LPVOID
    _k32.VirtualAlloc.argtypes = [wintypes.LPVOID, ctypes.c_size_t, wintypes.DWORD, wintypes.DWORD]
    _k32.VirtualFree.restype = wintypes.BOOL
    _k32.VirtualFree.argtypes = [wintypes.LPVOID, ctypes.c_size_t, wintypes.DWORD]
    _MEM_COMMIT, _MEM_RESERVE, _MEM_RELEASE, _PAGE_READWRITE = 0x1000, 0x2000, 0x8000, 0x04

    class _PMC(ctypes.Structure):
        _fields_ = [("cb", wintypes.DWORD), ("PageFaultCount", wintypes.DWORD), ("PeakWorkingSetSize", ctypes.c_size_t),
                    ("WorkingSetSize", ctypes.c_size_t), ("QuotaPeakPagedPoolUsage", ctypes.c_size_t),
                    ("QuotaPagedPoolUsage", ctypes.c_size_t), ("QuotaPeakNonPagedPoolUsage", ctypes.c_size_t),
                    ("QuotaNonPagedPoolUsage", ctypes.c_size_t), ("PagefileUsage", ctypes.c_size_t),
                    ("PeakPagefileUsage", ctypes.c_size_t)]

    class _MSX(ctypes.Structure):
        _fields_ = [("dwLength", wintypes.DWORD), ("dwMemoryLoad", wintypes.DWORD), ("ullTotalPhys", ctypes.c_ulonglong),
                    ("ullAvailPhys", ctypes.c_ulonglong), ("ullTotalPageFile", ctypes.c_ulonglong),
                    ("ullAvailPageFile", ctypes.c_ulonglong), ("ullTotalVirtual", ctypes.c_ulonglong),
                    ("ullAvailVirtual", ctypes.c_ulonglong), ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]

    _psapi = ctypes.WinDLL("psapi")
    _k32.GetCurrentProcess.restype = wintypes.HANDLE
    _psapi.GetProcessMemoryInfo.argtypes = [wintypes.HANDLE, ctypes.c_void_p, wintypes.DWORD]
    _psapi.GetProcessMemoryInfo.restype = wintypes.BOOL
    _k32.GlobalMemoryStatusEx.argtypes = [ctypes.c_void_p]
    _k32.GlobalMemoryStatusEx.restype = wintypes.BOOL


class CommitReserve:
    """Ajon ajan pidettava commit-puskuri (Gt). release() ennen muistia vaativaa vaihetta, acquire() sen jalkeen."""

    def __init__(self, gt: float):
        self.size = int(max(0.0, gt) * _GT)
        self.addr = None
        self.failures = 0

    @property
    def held(self) -> bool:
        return self.addr is not None

    def acquire(self) -> bool:
        if not _IS_WIN or self.size <= 0 or self.addr is not None:
            return self.addr is not None or self.size <= 0 or not _IS_WIN
        addr = _k32.VirtualAlloc(None, self.size, _MEM_RESERVE | _MEM_COMMIT, _PAGE_READWRITE)
        if not addr:
            self.failures += 1
            return False
        self.addr = addr
        return True

    def release(self) -> None:
        if _IS_WIN and self.addr is not None:
            _k32.VirtualFree(self.addr, 0, _MEM_RELEASE)
            self.addr = None
            gc.collect()

    def __enter__(self):
        self.release()
        return self

    def __exit__(self, *exc):
        gc.collect()
        self.acquire()
        return False


def process_commit_gt() -> tuple[float, float]:
    """Taman prosessin commit nyt ja huippu (Gt). Muilla kuin Windowsilla (0, 0)."""
    if not _IS_WIN:
        return 0.0, 0.0
    pmc = _PMC()
    pmc.cb = ctypes.sizeof(_PMC)
    _psapi.GetProcessMemoryInfo(_k32.GetCurrentProcess(), ctypes.byref(pmc), pmc.cb)
    return pmc.PagefileUsage / _GT, pmc.PeakPagefileUsage / _GT


def system_commit_gt() -> tuple[float, float]:
    """Koneen vapaa ja kokonais-commit (Gt)."""
    if not _IS_WIN:
        return 0.0, 0.0
    m = _MSX()
    m.dwLength = ctypes.sizeof(_MSX)
    _k32.GlobalMemoryStatusEx(ctypes.byref(m))
    return m.ullAvailPageFile / _GT, m.ullTotalPageFile / _GT


def status_line(reserve: CommitReserve | None = None) -> str:
    cur, peak = process_commit_gt()
    free, tot = system_commit_gt()
    r = ""
    if reserve is not None and reserve.size:
        r = f", varaus {reserve.size / _GT:.1f} Gt {'pidossa' if reserve.held else 'EI pidossa'} (epaonnistui {reserve.failures})"
    return f"muisti: prosessi {cur:.2f} Gt (huippu {peak:.2f}){r}; koneen vapaa commit {free:.1f} / {tot:.1f} Gt"
