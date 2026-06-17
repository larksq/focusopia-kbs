---
doc_type: short
full_text: sources/3206 - Looking Beyond the Window - Global-Local Aligned CLIP for Training-free Open-Vocabulary Semantic Segmentation.md
---

# 3206. Looking Beyond the Window: Global-Local Aligned CLIP for Training-free Open-Vocabulary Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Looking Beyond the Window: Global-Local Aligned CLIP for Training-free Open-Vocabulary Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Looking_Beyond_the_Window_Global-Local_Aligned_CLIP_for_Training-free_Open-Vocabulary_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Looking_Beyond_the_Window_Global-Local_Aligned_CLIP_for_Training-free_Open-Vocabulary_CVPR_2026_paper.pdf

## Abstract-backed summary

A sliding-window inference strategy is commonly adopted in recent training-free open-vocabulary
semantic segmentation methods to overcome limitation of the CLIP in processing high-resolution
images. However, this approach introduces a new challenge: each window is processed independently,
leading to semantic discrepancy across windows. To address this issue, we propose Global-Local
Aligned CLIP (GLA-CLIP), a framework that facilitates comprehensive information exchange across
windows. Rather than limiting attention to tokens within individual windows, GLA-CLIP extends
key-value tokens to incorporate contextual cues from all windows. Nevertheless, we observe a window
bias: outer-window tokens are less likely to be attended, since query features are produced through
interactions within the inner window patches, thereby lacking semantic grounding beyond their local
context. To mitigate this, we introduce a proxy anchor, constructed by aggregating tokens highly
similar to the given query from all windows, which provides a unified semantic reference for
measuring similarity across both inner- and outer-window patches. Furthermore, we propose a dynamic
normalization scheme that adjusts attention strength according to object scale by dynamically
scaling and thresholding the attention map to cope with small-object scenarios. Moreover, GLA-CLIP
can be equipped on existing methods and broad their receptive field. Extensive experiments validate
the effectiveness of GLA-CLIP in enhancing training-free open-vocabulary semantic segmentation
performance. Codes are available at github.com/2btlFe/GLA-CLIP

## Key concepts

- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/3206 - Looking Beyond the Window - Global-Local Aligned CLIP for Training-free Open-Vocabulary Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, ByeongCheol, Seong, Hyun Seok, Hyun, Sangeek, Park, Gilhan, Moon, WonJun, Heo, Jae-Pil

