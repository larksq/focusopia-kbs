---
doc_type: short
full_text: sources/1382 - 3D-IDE - 3D Implicit Depth Emergent.md
---

# 1382. 3D-IDE: 3D Implicit Depth Emergent

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D-IDE: 3D Implicit Depth Emergent
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_3D-IDE_3D_Implicit_Depth_Emergent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_3D-IDE_3D_Implicit_Depth_Emergent_CVPR_2026_paper.pdf

## Abstract-backed summary

Leveraging 3D information within Multimodal Large Language Models (MLLMs) has recently shown
significant advantages for indoor scene understanding. However, existing methods, including those
using explicit ground-truth 3D positional encoding and those grafting external 3D foundation models
for implicit geometry, struggle with the trade-off in 2D-3D representation fusion, leading to
suboptimal deployment. To this end, we propose 3D-Implicit Depth Emergence, a method that reframes
3D perception as an emergent property derived from geometric self-supervision rather than explicit
encoding. Our core insight is the Implicit Geometric Emergence Principle: by strategically
leveraging privileged geometric supervision through mechanisms like a fine-grained geometry
validator and global representation constraints, we construct an information bottleneck. This
bottleneck forces the model to maximize the mutual information between visual features and 3D
structures, allowing 3D awareness to emerge naturally within a unified visual representation. Unlike
existing approaches, our method enables 3D perception to emerge implicitly, disentangling features
in dense regions and, crucially, eliminating depth and pose dependencies during inference with zero
latency overhead. This paradigm shift from external grafting to implicit emergence represents a
fundamental rethinking of 3D knowledge integration in visual-language models. Extensive experiments
demonstrate that our method surpasses SOTA on multiple 3D scene understanding benchmarks. Our
approach achieves a 55% reduction in inference latency while maintaining strong performance across
diverse downstream tasks, underscoring the effectiveness of meticulously designed auxiliary
objectives for dependency-free 3D understanding. Source code can be found at \href
https://chushanzhang.github.io/3D-IDE/ \textcolor[HTML] E8477A \small\texttt
github.com/ChushanZhang/3D-IDE .

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1382 - 3D-IDE - 3D Implicit Depth Emergent]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chushan, Lu, Ruihan, Tong, Jinguang, Wang, Yikai, Li, Hongdong

