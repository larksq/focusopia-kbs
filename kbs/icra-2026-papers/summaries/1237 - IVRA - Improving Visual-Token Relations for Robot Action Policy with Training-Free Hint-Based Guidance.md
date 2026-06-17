---
doc_type: short
full_text: sources/1237 - IVRA - Improving Visual-Token Relations for Robot Action Policy with Training-Free Hint-Based Guidance.md
---

# 1237. IVRA: Improving Visual-Token Relations for Robot Action Policy with Training-Free Hint-Based Guidance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** IVRA: Improving Visual-Token Relations for Robot Action Policy with Training-Free Hint-Based Guidance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.16207v2
- PDF: https://arxiv.org/pdf/2601.16207v2

## Abstract-backed summary

Many Vision-Language-Action (VLA) models flatten image patches into a 1D token sequence, weakening
the 2D spatial cues needed for precise manipulation. We introduce IVRA, a lightweight, training-free
method that improves spatial understanding by exploiting affinity hints already available in the
model's built-in vision encoder, without requiring any external encoder or retraining. IVRA
selectively injects these affinity signals into a language-model layer in which instance-level
features reside. This inference-time intervention realigns visual-token interactions and better
preserves geometric structure while keeping all model parameters fixed. We demonstrate the
generality of IVRA by applying it to diverse VLA architectures (LLaRA, OpenVLA, and FLOWER) across
simulated benchmarks spanning both 2D and 3D manipulation (VIMA and LIBERO) and on various
real-robot tasks. On 2D VIMA, IVRA improves average success by +4.2% over the baseline LLaRA in a
low-data regime. On 3D LIBERO, it yields consistent gains over the OpenVLA and FLOWER baselines,
including improvements when baseline accuracy is near saturation (96.3% -> 97.1). Code and
visualizations are available at: jongwoopark7978.github.io/IVRA

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/1237 - IVRA - Improving Visual-Token Relations for Robot Action Policy with Training-Free Hint-Based Guidance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jongwoo Park, Kanchana Ranasinghe, Jinhyeok Jang, Cristina Mata, Yoo Sung Jang, Michael S Ryoo

