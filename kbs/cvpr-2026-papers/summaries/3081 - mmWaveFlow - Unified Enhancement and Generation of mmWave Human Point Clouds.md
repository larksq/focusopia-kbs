---
doc_type: short
full_text: sources/3081 - mmWaveFlow - Unified Enhancement and Generation of mmWave Human Point Clouds.md
---

# 3081. mmWaveFlow: Unified Enhancement and Generation of mmWave Human Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** mmWaveFlow: Unified Enhancement and Generation of mmWave Human Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_mmWaveFlow_Unified_Enhancement_and_Generation_of_mmWave_Human_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_mmWaveFlow_Unified_Enhancement_and_Generation_of_mmWave_Human_Point_Clouds_CVPR_2026_paper.pdf

## Abstract-backed summary

Millimeter-wave (mmWave) point clouds have attracted increasing interest in human sensing due to
their robustness, privacy preservation, and low cost. However, their practical adoption is hindered
by the inherent sparsity of data and the lack of large-scale annotated dataset. We revisit
generative modeling and propose a unified flow-matching framework mmWaveFlow that unifies
enhancement and generation of mmWave point clouds by learning an invertible transport between dense
and sparse point clouds. We leverage paired data and a Cross-modal Latent Alignment module to
enforce semantic alignment and bridge the modality gap. We find that condition-free flow matching is
more vulnerable to latent path crossings, which impair transport. Therefore, we propose Origin-Aware
Flow Matching (OA-Flow) by conditioning transport on the path origin to mitigate ambiguity in
bidirectional transport. Results of experiments across multiple datasets demonstrate the
effectiveness of mmWaveFlow for mmWave human point clouds generation and enhancement. We also
observe consistent gains in downstream tasks, highlighting the promise of our framework for human
sensing. Codes are available at https://github.com/suchang-99/mmWaveFlow.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3081 - mmWaveFlow - Unified Enhancement and Generation of mmWave Human Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Chang, Jin, Beihong, Shi, Qiwen, Wang, Zhi

