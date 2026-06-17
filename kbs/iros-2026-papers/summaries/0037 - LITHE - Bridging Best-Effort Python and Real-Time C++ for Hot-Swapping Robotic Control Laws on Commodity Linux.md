---
doc_type: short
full_text: sources/0037 - LITHE - Bridging Best-Effort Python and Real-Time C++ for Hot-Swapping Robotic Control Laws on Commodity Linux.md
---

# 0037. LITHE: Bridging Best-Effort Python and Real-Time C++ for Hot-Swapping Robotic Control Laws on Commodity Linux

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** LITHE: Bridging Best-Effort Python and Real-Time C++ for Hot-Swapping Robotic Control Laws on Commodity Linux
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07442v1
- PDF: https://arxiv.org/pdf/2603.07442v1

## Abstract-backed summary

Modern robotic systems rely on hierarchical control, where a high-level "Brain" (Python) directs a
lower-level "Spine" (C++ real-time controller). Despite its necessity, this hierarchy makes it
difficult for the Brain to completely rewrite the Spine's immutable control logic, consequently
inhibiting fundamental adaptation for different tasks and environments. Conventional approaches
require complex middleware, proprietary hardware, or sacrifice real-time performance. We present
LITHE (Linux Isolated Threading for Hierarchical Execution), a lightweight software architecture
that collapses the robot control hierarchy onto a commodity single-board computer (Raspberry Pi 4B
with pi3hat), while maintaining safe frequency decoupling between the Brain and Spine. LITHE
integrates strict CPU isolation (isolcpus), lock-free inter-process communication (IPC), and
pipelined execution to meet high-frequency deadlines with minimal jitter. By adding multi-threaded
dynamic linking, LITHE enables a Python-based Brain to dynamically evolve the logic of a 1kHz C++
Spine without interruption. We validate "functional real-time" system performance with worst-case
execution time (WCET) < 100 $μ$s and maximum release jitter (MRJ) < 4 $μ$s under heavy load. We
demonstrate a novel application where a large language model (LLM) supervisor performs online system
identification to evolve a real-time controller on-the-fly, without interrupting the 1 kHz control
loop. In essence, LITHE eliminates the "immutable compiled code" bottleneck for best-effort Brains
to synthesize and inject completely new control laws into the real-time Spine. This bridges a
critical gap between high-level AI and low-level real-time control to unlock continuous real-time
evolution of embodied intelligence in safe, human-in-the-loop systems.

## Key concepts

- [[concepts/accurate-time-control|Accurate Time Control]]
- [[concepts/accurate-time-control-while|Accurate Time Control While]]
- [[concepts/control-this|Control This]]
- [[concepts/high-level|High Level]]

## Source note

- [[sources/0037 - LITHE - Bridging Best-Effort Python and Real-Time C++ for Hot-Swapping Robotic Control Laws on Commodity Linux]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: He Kai Lim, Tyler R. Clites

