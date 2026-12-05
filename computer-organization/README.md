\# Computer Organization and Architecture



A collection of Python implementations developed as part of 5th-semester Computer Organization and Architecture coursework (2024).



The exercises explore binary arithmetic algorithms and basic memory management concepts.



\## Contents



| File | Description |

|---|---|

| `adder\_subtracter.py` | Binary logic operations, full-adder implementation, addition, and two's-complement subtraction. |

| `mul.py` | Unsigned binary multiplication using partial products and repeated addition. |

| `unsigned-multiplication.py` | Shift-and-add implementation of unsigned binary multiplication. |

| `booth.py` | Booth's algorithm for signed binary multiplication, with intermediate register-state output. |

| `restoring\_division.py` | Restoring binary division algorithm. |

| `non\_restoring\_division.py` | Non-restoring binary division algorithm. |

| `page\_replacement.py` | LRU page replacement simulation using recency counters. |



\## Implementation Notes



\- Arithmetic operations are implemented using binary strings rather than relying on Python's built-in integer arithmetic.

\- `adder\_subtracter.py` provides shared binary arithmetic functions used by several of the other scripts.

\- Multiplication and division exercises demonstrate different approaches to register-based arithmetic.

\- The page replacement exercise simulates a fixed-size cache and tracks page hits and misses.



\## Limitations



These are educational implementations rather than production-ready utilities. They have limited input validation, fixed-width assumptions in some algorithms, and known implementation issues. Some scripts also rely on shared modules that execute interactive code when imported.



The implementations are preserved primarily as a record of coursework and algorithmic exploration.

