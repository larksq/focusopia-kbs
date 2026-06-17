---
doc_type: short
full_text: sources/2436 - TextOVSR - Text-Guided Real-World Opera Video Super-Resolution.md
---

# 2436. TextOVSR: Text-Guided Real-World Opera Video Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** TextOVSR: Text-Guided Real-World Opera Video Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chang_TextOVSR_Text-Guided_Real-World_Opera_Video_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chang_TextOVSR_Text-Guided_Real-World_Opera_Video_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Many classic opera videos exhibit poor visual quality due to the limitations of early filming
equipment and long-term degradation during storage. Although real-world video super-resolution
(RWVSR) has achieved significant advances in recent years, directly applying existing methods to
degraded opera videos remains challenging. The difficulties are twofold. First, accurately modeling
real-world degradations is complex: simplistic combinations of classical degradation kernels fail to
capture the authentic noise distribution, while methods that extract real noise patches from
external datasets are prone to style mismatches that introduce visual artifacts. Second, current
RWVSR methods, which rely solely on degraded image features, struggle to reconstruct realistic and
detailed textures due to a lack of high-level semantic guidance. To address these issues, we propose
a Text-guided Dual-Branch Opera Video Super-Resolution (TextOVSR) network, which introduces two
types of textual prompts to guide the super-resolution process. Specifically,
degradation-descriptive text, derived from the degradation process, is incorporated into the
negative branch to constrain the solution space. Simultaneously, content-descriptive text is
incorporated into a positive branch and our proposed Text-Enhanced Discriminator (TED) to provide
semantic guidance for enhanced texture reconstruction. Furthermore, we design a Degradation-Robust
Feature Fusion (DRF) module to facilitate cross-modal feature fusion while suppressing degradation
interference. Experiments on our OperaLQ benchmark show that TextOVSR outperforms state-of-the-art
methods both qualitatively and quantitatively. The code is available at
https://github.com/ChangHua0/TextOVSR.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/2436 - TextOVSR - Text-Guided Real-World Opera Video Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chang, Hua, Xu, Xin, Liu, Wei, Wu, Jiayi, Jiang, Kui, Ma, Fei, Tian, Qi

