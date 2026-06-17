---
doc_type: short
full_text: sources/0302 - AVA-Bench - Atomic Visual Ability Benchmark for Vision Foundation Models.md
---

# 0302. AVA-Bench: Atomic Visual Ability Benchmark for Vision Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** AVA-Bench: Atomic Visual Ability Benchmark for Vision Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_AVA-Bench_Atomic_Visual_Ability_Benchmark_for_Vision_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_AVA-Bench_Atomic_Visual_Ability_Benchmark_for_Vision_Foundation_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The rise of vision foundation models (VFMs) calls for systematic evaluation. A common approach pairs
VFMs with large language models (LLMs) as general-purpose heads, followed by evaluation on broad
Visual Question Answering (VQA) benchmarks. However, this protocol has two key blind spots: (i)
Instruction tuning data may not align with VQA test distributions, meaning a wrong prediction can
stem from such data mismatch rather than VFMs' visual shortcomings; (ii) VQA benchmarks often
require multiple visual abilities in a single question, making it difficult to determine whether
errors arise from the lack of all required abilities or just one key ability. To address these gaps,
we introduce AVA-Bench, the first benchmark that explicitly disentangles 14 Atomic Visual Abilities
(AVAs), foundational skills such as localization, depth estimation, and spatial understanding, which
collectively support complex visual reasoning tasks. By decoupling AVAs and matching training and
test distributions within each, AVA-Bench pinpoints exactly where a VFM excels or falters. Applying
AVA-Bench to leading VFMs thus reveals distinctive "ability fingerprints," turning VFM selection
from educated guesswork into principled engineering. Notably, we find that a 0.5B LLM yields similar
VFM rankings as a 7B LLM while cutting GPU hours by 8x, enabling more efficient evaluation. By
offering a comprehensive and transparent benchmark, we hope AVA-Bench lays the foundation for the
next generation of VFMs.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0302 - AVA-Bench - Atomic Visual Ability Benchmark for Vision Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Zheda, Chowdhury, Arpita, Wang, Zihe, Jeon, Sooyoung, Wang, Lemeng, Hou, Jiacheng, Kil, Jihyung, Chao, Wei-Lun

