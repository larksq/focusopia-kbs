---
doc_type: short
full_text: sources/1961 - Too Vivid to Be Real? Benchmarking and Calibrating Generative Color Fidelity.md
---

# 1961. Too Vivid to Be Real? Benchmarking and Calibrating Generative Color Fidelity

**Source type:** CVPR 2026 accepted paper
**Paper title:** Too Vivid to Be Real? Benchmarking and Calibrating Generative Color Fidelity
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_Too_Vivid_to_Be_Real_Benchmarking_and_Calibrating_Generative_Color_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_Too_Vivid_to_Be_Real_Benchmarking_and_Calibrating_Generative_Color_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in text-to-image (T2I) generation have greatly improved visual quality, yet
producing images that appear visually authentic to real-world photography remains challenging. This
is partly due to biases in existing evaluation paradigms: human ratings and preference-trained
metrics often favor visually vivid images with exaggerated saturation and contrast, which make
generations often too vivid to be real even when prompted for realistic-style images.To address this
issue, we present Color Fidelity Dataset (CFD) and Color Fidelity Metric (CFM) for objective
evaluation of color fidelity in realistic-style generations. CFD contains over 1.3M real and
synthetic images with ordered levels of color realism, while CFM employs a multimodal encoder to
learn perceptual color fidelity. In addition, we propose a training-free Color Fidelity Refinement
(CFR) that adaptively modulates spatial-temporal guidance scale in generation, thereby enhancing
color authenticity.Together, CFD supports CFM for assessment, whose learned attention further guides
CFR to refine T2I fidelity, forming a progressive framework for assessing and improving color
fidelity in realistic-style T2I generation. The dataset and code are available at
https://github.com/ZhengyaoFang/CFM.

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1961 - Too Vivid to Be Real? Benchmarking and Calibrating Generative Color Fidelity]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fang, Zhengyao, Jia, Zexi, Zhong, Yijia, Luo, Pengcheng, Zhang, Jinchao, Lu, Guangming, Yu, Jun, Pei, Wenjie

