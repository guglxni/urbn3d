"""Packs numbers for src/core/columns.js, which says how. The same as columns.js"""

import numpy as np


def steps_of(rows):
    rows = np.asarray(rows).astype(np.int64)
    return np.diff(rows, axis=0, prepend=np.zeros((1, rows.shape[1]), np.int64))


def pack_shorts(rows):
    steps = steps_of(rows).astype(np.int16)
    packed = ((steps << 1) ^ (steps >> 15)).astype(np.uint16)
    return b''.join((column >> 8).astype(np.uint8).tobytes() + (column & 255).astype(np.uint8).tobytes() for column in packed.T)


def pack_bytes(rows):
    return b''.join((column & 255).astype(np.uint8).tobytes() for column in steps_of(rows).T)


def pack_corners(corners):
    corners = np.asarray(corners, np.int64)
    first_unused = np.concatenate([[0], np.maximum.accumulate(corners + 1)[:-1]])
    behind = first_unused - corners
    return b''.join(((behind >> shift) & 255).astype(np.uint8).tobytes() for shift in (16, 8, 0))
