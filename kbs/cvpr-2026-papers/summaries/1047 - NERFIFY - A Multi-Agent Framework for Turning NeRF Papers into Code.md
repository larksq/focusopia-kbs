---
doc_type: short
full_text: sources/1047 - NERFIFY - A Multi-Agent Framework for Turning NeRF Papers into Code.md
---

# 1047. NERFIFY: A Multi-Agent Framework for Turning NeRF Papers into Code

**Source type:** CVPR 2026 accepted paper
**Paper title:** NERFIFY: A Multi-Agent Framework for Turning NeRF Papers into Code
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jain_NERFIFY_A_Multi-Agent_Framework_for_Turning_NeRF_Papers_into_Code_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jain_NERFIFY_A_Multi-Agent_Framework_for_Turning_NeRF_Papers_into_Code_CVPR_2026_paper.pdf

## Abstract-backed summary

The proliferation of neural radiance field (NeRF) research requires significant efforts to
reimplement papers before building upon them. We introduce NERFIFY, a multi-agent framework that
reliably converts NeRF research papers into trainable Nerfstudio plugins, in contrast to generic
paper-to-code methods and frontier models like GPT-5 that usually fail to produce runnable code.
NERFIFY achieves domain-specific executability through six key innovations: (1) Context-free grammar
(CFG): LLM synthesis is constrained by Nerfstudio formalized as a CFG, ensuring generated code
satisfies architectural invariants. (2) Graph-of-Thought code synthesis: Specialized
multi-file-agents generate repositories in topological dependency order, validating contracts and
errors at each node. (3) Compositional citation recovery: Agents automatically retrieve and
integrate components (samplers, encoders, proposal networks) from citation graphs of references. (4)
Visual feedback: Artifacts are diagnosed through PSNR-minima ROI analysis, cross-view geometric
validation, and VLM-guided patching to iteratively improve quality. (5) Knowledge enhancement:
Beyond reproduction, methods can be improved with novel regularizers or architectural optimizations.
(6) Benchmarking: An evaluation framework is designed for NeRF paper-to-code synthesis across 30
diverse papers. On papers without public implementations, NERFIFY achieves visual quality matching
expert human code (+-0.5 dB PSNR, +-0.2 SSIM) while reducing implementation time from weeks to
minutes. NERFIFY demonstrates that a domain-aware design enables code translation for complex vision
papers, potentiating accelerated and democratized reproducible research. Code, data and
implementations are publicly available at https://seemandhar.github.io/NERFIFY/.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]

## Source note

- [[sources/1047 - NERFIFY - A Multi-Agent Framework for Turning NeRF Papers into Code]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jain, Seemandhar, Gupta, Keshav, Gupta, Kunal, Chandraker, Manmohan

